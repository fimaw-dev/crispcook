import os
import re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
STAGE_DIR = os.path.join(ROOT, ".next", "server", "app")

def extract_tag_content(html, tag_name):
    # Matches <title>...</title>
    match = re.search(rf"<{tag_name}>(.*?)</{tag_name}>", html, re.IGNORECASE)
    return match.group(1).strip() if match else None

def extract_meta_content_by_name(html, name_val):
    # Matches <meta name="robots" content="..." /> or <meta content="..." name="robots" />
    pattern = rf'<meta[^>]*?name=["\']{re.escape(name_val)}["\'][^>]*?content=["\'](.*?)["\']'
    match = re.search(pattern, html, re.IGNORECASE)
    if not match:
        pattern = rf'<meta[^>]*?content=["\'](.*?)["\'][^>]*?name=["\']{re.escape(name_val)}["\']'
        match = re.search(pattern, html, re.IGNORECASE)
    return match.group(1).strip() if match else None

def extract_meta_content_by_property(html, prop_val):
    # Matches <meta property="og:title" content="..." />
    pattern = rf'<meta[^>]*?property=["\']{re.escape(prop_val)}["\'][^>]*?content=["\'](.*?)["\']'
    match = re.search(pattern, html, re.IGNORECASE)
    if not match:
        pattern = rf'<meta[^>]*?content=["\'](.*?)["\'][^>]*?property=["\']{re.escape(prop_val)}["\']'
        match = re.search(pattern, html, re.IGNORECASE)
    return match.group(1).strip() if match else None

def extract_canonical_href(html):
    # Matches <link rel="canonical" href="..." />
    pattern = rf'<link[^>]*?rel=["\']canonical["\'][^>]*?href=["\'](.*?)["\']'
    match = re.search(pattern, html, re.IGNORECASE)
    if not match:
        pattern = rf'<link[^>]*?href=["\'](.*?)["\'][^>]*?rel=["\']canonical["\']'
        match = re.search(pattern, html, re.IGNORECASE)
    return match.group(1).strip() if match else None

def scan_html_files():
    if not os.path.exists(STAGE_DIR):
        print(f"Build directory {STAGE_DIR} not found. Please build the project first.")
        return

    print("==================================================")
    print("        NEXT.JS METADATA & SEO CHECK              ")
    print("==================================================")

    html_files = []
    for dirpath, _, filenames in os.walk(STAGE_DIR):
        for filename in filenames:
            # We want to audit the generated HTML route pages
            if filename.endswith(".html") and not filename.startswith("not-found"):
                html_files.append(os.path.join(dirpath, filename))

    for filepath in sorted(html_files):
        rel_path = os.path.relpath(filepath, STAGE_DIR)
        route_name = "/" + rel_path.replace(".html", "").replace("\\", "/")
        if route_name.endswith("/index"):
            route_name = route_name[:-6]
        if route_name == "/index":
            route_name = "/"

        with open(filepath, "r", encoding="utf-8") as f:
            content = f.read()

        title = extract_tag_content(content, "title") or "MISSING"
        description = extract_meta_content_by_name(content, "description") or "MISSING"
        robots = extract_meta_content_by_name(content, "robots") or "MISSING"
        canonical = extract_canonical_href(content) or "MISSING"

        og_title_val = extract_meta_content_by_property(content, "og:title") or "MISSING"
        og_desc_val = extract_meta_content_by_property(content, "og:description") or "MISSING"
        og_url_val = extract_meta_content_by_property(content, "og:url") or "MISSING"
        og_image_val = extract_meta_content_by_property(content, "og:image") or "MISSING"
        twitter_title_val = extract_meta_content_by_name(content, "twitter:title") or "MISSING"

        print(f"\nRoute: {route_name}")
        print(f"  URL Path:          {rel_path}")
        print(f"  Title:             {title}")
        print(f"  Description:       {description}")
        print(f"  Robots:            {robots}")
        print(f"  Canonical:         {canonical}")
        print(f"  OG Title:          {og_title_val}")
        print(f"  OG Description:    {og_desc_val}")
        print(f"  OG Url:            {og_url_val}")
        print(f"  OG Image:          {og_image_val}")
        print(f"  Twitter Title:     {twitter_title_val}")

        # Warn if some metadata values are missing or questionable
        issues = []
        if title == "MISSING":
            issues.append("Missing <title> tag")
        if description == "MISSING":
            issues.append("Missing meta description")
        if canonical == "MISSING":
            issues.append("Missing canonical link")
        elif canonical.startswith("/"):
            issues.append(f"Canonical URL is relative: '{canonical}' instead of absolute")
        
        # Check standard openGraph duplicates or overrides
        if og_title_val != "MISSING" and title != "MISSING":
            # layout title: "CookTools — Free Cooking, Kitchen & Nutrition Tools" (siteName + tagline)
            if og_title_val == "CookTools — Free Cooking, Kitchen & Nutrition Tools" and route_name != "/":
                issues.append(f"OG Title inherits default layout title value instead of route title ({og_title_val})")
        if og_desc_val != "MISSING" and description != "MISSING":
            if "CookTools is a free suite of practical cooking" in og_desc_val and route_name != "/":
                issues.append(f"OG Description inherits default layout description instead of route description")

        # Admin page specific warning
        if "admin" in route_name:
            if "index" in robots and "follow" in robots:
                issues.append("Admin route is indexable! Should contain 'noindex, nofollow'")

        if issues:
            print("  ISSUES FOUND:")
            for issue in issues:
                print(f"    - {issue}")

if __name__ == "__main__":
    scan_html_files()
