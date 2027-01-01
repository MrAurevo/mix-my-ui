"""Ouvre 8 fenêtres WebView2 pilotables (port 9377), lance le script donné, puis ferme tout. python navigateur.py script.py [arguments]"""
import os,sys,subprocess,time
os.environ["WEBVIEW2_ADDITIONAL_BROWSER_ARGUMENTS"]="--remote-debugging-port=9377 --disable-renderer-backgrounding --disable-backgrounding-occluded-windows --disable-background-timer-throttling"
import webview
F=[webview.create_window(f"t{i}",html="<title>t</title>",width=1240,height=840) for i in range(8)]
def go():
    time.sleep(4)
    try:subprocess.run([sys.executable]+sys.argv[1:],timeout=280)
    finally:
        for f in F:f.destroy()
webview.start(go,private_mode=True,gui="edgechromium")
