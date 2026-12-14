# -*- coding: utf-8 -*-
"""通过 CDP（Chrome DevTools Protocol）取页面 DOM。

背景：Edge 159.0.4402.55 起 `--dump-dom` 不再向 stdout 输出任何内容
（实测退出码 0、stdout 0 字节，old/new 两种 headless 都失效），
但 `--screenshot` 与远程调试仍正常。所以改用 CDP 拿 DOM。
"""
import json
import os
import shutil
import socket
import subprocess
import tempfile
import time
import urllib.request

EDGE = r'C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe'


def _free_port():
    s = socket.socket()
    s.bind(('127.0.0.1', 0))
    p = s.getsockname()[1]
    s.close()
    return p


def get_dom(url, width=1440, height=900, wait_ms=6000, timeout=120):
    """打开 url，等 wait_ms 后返回 document.documentElement.outerHTML"""
    import websocket  # websocket-client

    port = _free_port()
    prof = tempfile.mkdtemp(prefix='cdp_')
    proc = subprocess.Popen(
        [EDGE, '--headless=new', '--disable-gpu',
         '--remote-debugging-port=%d' % port,
         '--user-data-dir=%s' % prof,
         '--window-size=%d,%d' % (width, height),
         '--no-first-run', '--no-default-browser-check',
         '--disable-extensions', '--mute-audio',
         '--disable-background-mode',
         '--disable-background-networking',
         '--disable-component-update',
         '--disable-sync',
         '--disable-default-apps',
         '--no-service-autorun',
         '--disable-breakpad',
         '--disable-client-side-phishing-detection',
         '--password-store=basic',
         '--use-mock-keychain',
         url],
        stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    ws = None
    try:
        target = None
        deadline = time.time() + timeout
        while time.time() < deadline:
            try:
                with urllib.request.urlopen('http://127.0.0.1:%d/json' % port, timeout=2) as r:
                    lst = json.loads(r.read().decode('utf-8'))
                pages = [t for t in lst
                         if t.get('type') == 'page' and t.get('webSocketDebuggerUrl')]
                if pages:
                    target = pages[0]
                    break
            except Exception:
                pass
            time.sleep(0.3)
        if not target:
            raise RuntimeError('未拿到 CDP 目标（端口 %d）' % port)

        time.sleep(max(0, wait_ms) / 1000.0)
        ws = websocket.create_connection(target['webSocketDebuggerUrl'],
                                         timeout=30, max_size=64 * 1024 * 1024)
        seq = [0]

        def call(method, params=None):
            seq[0] += 1
            ws.send(json.dumps({'id': seq[0], 'method': method, 'params': params or {}}))
            while True:
                msg = json.loads(ws.recv())
                if msg.get('id') == seq[0]:
                    return msg

        call('Runtime.enable')
        res = call('Runtime.evaluate', {
            'expression': 'document.documentElement.outerHTML',
            'returnByValue': True,
            'awaitPromise': False,
        })
        val = ((res.get('result') or {}).get('result') or {}).get('value')
        return val or ''
    finally:
        if ws is not None:
            try:
                ws.close()
            except Exception:
                pass
        # 结束整棵进程树：Edge 会派生 GPU/渲染/网络等多个子进程，
        # 只 terminate 主进程会留下子进程（曾一次残留 37 个）
        try:
            subprocess.run(['taskkill', '/F', '/T', '/PID', str(proc.pid)],
                           stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, timeout=25)
        except Exception:
            try:
                proc.kill()
            except Exception:
                pass
        # taskkill /T 拿不到已 reparent 的子进程：按本实例专属 profile 路径，连扫三轮
        for _round in range(3):
            try:
                _ps = ("Get-CimInstance Win32_Process -Filter \"Name='msedge.exe'\" | "
                       "Where-Object { $_.CommandLine -like '*%s*' } | "
                       "ForEach-Object { Stop-Process -Id $_.ProcessId -Force -ErrorAction SilentlyContinue }" % prof)
                subprocess.run(['powershell', '-NoProfile', '-Command', _ps],
                               stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, timeout=40)
            except Exception:
                pass
            time.sleep(1.0)
        try:
            proc.wait(timeout=15)
        except Exception:
            pass
        # profile 目录可能被子进程短暂占用，重试删除
        for _ in range(6):
            shutil.rmtree(prof, ignore_errors=True)
            if not os.path.exists(prof):
                break
            time.sleep(0.5)


def eval_js(url, expr, width=1440, height=900, wait_ms=4000, timeout=120):
    """打开 url，等 wait_ms 后在页面上下文执行 expr，返回结果（需可 JSON 序列化）"""
    import websocket

    port = _free_port()
    prof = tempfile.mkdtemp(prefix='cdp_')
    proc = subprocess.Popen(
        [EDGE, '--headless=new', '--disable-gpu',
         '--remote-debugging-port=%d' % port,
         '--user-data-dir=%s' % prof,
         '--window-size=%d,%d' % (width, height),
         '--no-first-run', '--no-default-browser-check',
         '--disable-extensions', '--mute-audio',
         '--disable-background-mode',
         '--disable-background-networking',
         '--disable-component-update',
         '--disable-sync',
         '--disable-default-apps',
         '--no-service-autorun',
         '--disable-breakpad',
         '--disable-client-side-phishing-detection',
         '--password-store=basic',
         '--use-mock-keychain',
         url],
        stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    ws = None
    try:
        target = None
        deadline = time.time() + timeout
        while time.time() < deadline:
            try:
                with urllib.request.urlopen('http://127.0.0.1:%d/json' % port, timeout=2) as r:
                    lst = json.loads(r.read().decode('utf-8'))
                pages = [x for x in lst if x.get('type') == 'page' and x.get('webSocketDebuggerUrl')]
                if pages:
                    target = pages[0]
                    break
            except Exception:
                pass
            time.sleep(0.3)
        if not target:
            raise RuntimeError('未拿到 CDP 目标')
        time.sleep(max(0, wait_ms) / 1000.0)
        ws = websocket.create_connection(target['webSocketDebuggerUrl'],
                                         timeout=60, max_size=64 * 1024 * 1024)
        seq = [0]

        def call(method, params=None):
            seq[0] += 1
            ws.send(json.dumps({'id': seq[0], 'method': method, 'params': params or {}}))
            while True:
                msg = json.loads(ws.recv())
                if msg.get('id') == seq[0]:
                    return msg

        call('Runtime.enable')
        res = call('Runtime.evaluate', {
            'expression': expr,
            'returnByValue': True,
            'awaitPromise': True,
        })
        r = (res.get('result') or {})
        if r.get('exceptionDetails'):
            raise RuntimeError('页面异常：' + json.dumps(r['exceptionDetails'], ensure_ascii=False)[:300])
        return (r.get('result') or {}).get('value')
    finally:
        if ws is not None:
            try:
                ws.close()
            except Exception:
                pass
        # 结束整棵进程树：Edge 会派生 GPU/渲染/网络等多个子进程，
        # 只 terminate 主进程会留下子进程（曾一次残留 37 个）
        try:
            subprocess.run(['taskkill', '/F', '/T', '/PID', str(proc.pid)],
                           stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, timeout=25)
        except Exception:
            try:
                proc.kill()
            except Exception:
                pass
        # taskkill /T 拿不到已 reparent 的子进程：按本实例专属 profile 路径，连扫三轮
        for _round in range(3):
            try:
                _ps = ("Get-CimInstance Win32_Process -Filter \"Name='msedge.exe'\" | "
                       "Where-Object { $_.CommandLine -like '*%s*' } | "
                       "ForEach-Object { Stop-Process -Id $_.ProcessId -Force -ErrorAction SilentlyContinue }" % prof)
                subprocess.run(['powershell', '-NoProfile', '-Command', _ps],
                               stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, timeout=40)
            except Exception:
                pass
            time.sleep(1.0)
        try:
            proc.wait(timeout=15)
        except Exception:
            pass
        # profile 目录可能被子进程短暂占用，重试删除
        for _ in range(6):
            shutil.rmtree(prof, ignore_errors=True)
            if not os.path.exists(prof):
                break
            time.sleep(0.5)


def screenshot(url, out_png, width=1440, height=1000, wait_ms=6000, timeout=120):
    """用 CDP 的 Page.captureScreenshot 截图（Edge 159 的 --screenshot 已失效）"""
    import base64
    import websocket

    port = _free_port()
    prof = tempfile.mkdtemp(prefix='shot_')
    proc = subprocess.Popen(
        [EDGE, '--headless=new', '--disable-gpu',
         '--remote-debugging-port=%d' % port,
         '--user-data-dir=%s' % prof,
         '--window-size=%d,%d' % (width, height),
         '--no-first-run', '--no-default-browser-check',
         '--disable-extensions', '--mute-audio', '--disable-sync',
         '--disable-background-mode', '--disable-component-update',
         url],
        stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    ws = None
    try:
        target = None
        deadline = time.time() + timeout
        while time.time() < deadline:
            try:
                with urllib.request.urlopen('http://127.0.0.1:%d/json' % port, timeout=2) as r:
                    lst = json.loads(r.read().decode('utf-8'))
                pages = [x for x in lst if x.get('type') == 'page' and x.get('webSocketDebuggerUrl')]
                if pages:
                    target = pages[0]
                    break
            except Exception:
                pass
            time.sleep(0.3)
        if not target:
            raise RuntimeError('未拿到 CDP 目标')
        time.sleep(max(0, wait_ms) / 1000.0)
        ws = websocket.create_connection(target['webSocketDebuggerUrl'],
                                         timeout=60, max_size=128 * 1024 * 1024)
        seq = [0]

        def call(method, params=None):
            seq[0] += 1
            ws.send(json.dumps({'id': seq[0], 'method': method, 'params': params or {}}))
            while True:
                msg = json.loads(ws.recv())
                if msg.get('id') == seq[0]:
                    return msg

        call('Page.enable')
        call('Emulation.setDeviceMetricsOverride', {
            'width': width, 'height': height, 'deviceScaleFactor': 1, 'mobile': width < 500})
        res = call('Page.captureScreenshot', {'format': 'png', 'captureBeyondViewport': False})
        data = (res.get('result') or {}).get('data')
        if not data:
            raise RuntimeError('截图返回空：' + json.dumps(res)[:200])
        with open(out_png, 'wb') as f:
            f.write(base64.b64decode(data))
        return os.path.getsize(out_png)
    finally:
        if ws is not None:
            try:
                ws.close()
            except Exception:
                pass
        try:
            subprocess.run(['taskkill', '/F', '/T', '/PID', str(proc.pid)],
                           stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, timeout=25)
        except Exception:
            pass
        for _round in range(3):
            try:
                _ps = ("Get-CimInstance Win32_Process -Filter \"Name='msedge.exe'\" | "
                       "Where-Object { $_.CommandLine -like '*%s*' } | "
                       "ForEach-Object { Stop-Process -Id $_.ProcessId -Force -ErrorAction SilentlyContinue }" % prof)
                subprocess.run(['powershell', '-NoProfile', '-Command', _ps],
                               stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, timeout=40)
            except Exception:
                pass
            time.sleep(0.8)
        for _ in range(6):
            shutil.rmtree(prof, ignore_errors=True)
            if not os.path.exists(prof):
                break
            time.sleep(0.5)


if __name__ == '__main__':
    import sys
    u = sys.argv[1] if len(sys.argv) > 1 else 'about:blank'
    d = get_dom(u, 1280, 900, 3000)
    print('DOM 长度:', len(d))
    print(d[:300])
