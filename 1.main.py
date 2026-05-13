'''
整理 by youzi_spider
'''
import subprocess
from functools import partial
subprocess.Popen =partial(subprocess.Popen,encoding="utf-8")
import requests,execjs,json, time,re

with open("./3.run.js","r",encoding="utf-8") as f:
    js = f.read()
    js = execjs.compile(js)

