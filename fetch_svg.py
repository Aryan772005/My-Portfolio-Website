import urllib.request
import re
url = 'https://upload.wikimedia.org/wikipedia/commons/5/53/India_outline_map.svg'
try:
    req = urllib.request.Request(url, headers={'User-Agent': 'AryanPortfolio/1.0 (aryansinghtariani@gmail.com)'})
    html = urllib.request.urlopen(req).read().decode('utf-8')
    path = re.search(r'<path[^>]*d="([^"]+)"', html)
    if path:
        print(path.group(1)[:200])
        with open('india_path.txt', 'w') as f:
            f.write(path.group(1))
    else:
        print('Path not found')
except Exception as e:
    print(e)
