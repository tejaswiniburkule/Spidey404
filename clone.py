import urllib.request
import re
import os

def download_site():
    base_url = "https://cohortpccoe.in"
    try:
        req = urllib.request.Request(base_url, headers={'User-Agent': 'Mozilla/5.0'})
        html = urllib.request.urlopen(req).read().decode('utf-8')
    except Exception as e:
        print("Failed to fetch HTML:", e)
        return

    def download_asset(path):
        if not path.startswith('/'): return
        url = base_url + path
        local_path = os.path.join(".", path.lstrip('/'))
        os.makedirs(os.path.dirname(local_path), exist_ok=True)
        print("Downloading", url, "to", local_path)
        try:
            req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
            with urllib.request.urlopen(req) as response, open(local_path, 'wb') as out_file:
                out_file.write(response.read())
        except Exception as e:
            print("Failed:", e)

    # Find assets in HTML
    for match in re.findall(r'src="(/[^"]+)"', html):
        download_asset(match)
    for match in re.findall(r'href="(/[^"]+)"', html):
        download_asset(match)

    # Adjust paths in HTML to be relative
    html = html.replace('href="/', 'href="./').replace('src="/', 'src="./')
    
    with open('index.html', 'w', encoding='utf-8') as f:
        f.write(html)
    print("Done")

if __name__ == "__main__":
    download_site()
