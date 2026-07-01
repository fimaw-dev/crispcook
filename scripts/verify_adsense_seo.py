import os
import sys
import json
import re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

def audit():
    errors = []
    warnings = []

    # 1. Check settings file
    settings_path = os.path.join(ROOT, "content", "settings.json")
    if not os.path.exists(settings_path):
        errors.append("content/settings.json file is missing.")
    else:
        try:
            with open(settings_path, "r", encoding="utf-8") as f:
                data = json.load(f)
            
            # Check for dummy values
            pub_id = data.get("ads", {}).get("publisherId", "")
            if pub_id == "ca-pub-0000000000000000" or not pub_id:
                warnings.append("AdSense configuration carries the default dummy publisherId.")
            
            verification = data.get("googleSiteVerification", "")
            if not verification:
                warnings.append("googleSiteVerification is empty. Verify code is missing.")

            site_url = data.get("siteUrl", "")
            if "cooktools.app" in site_url and not os.path.exists(os.path.join(ROOT, ".prod-deployed")):
                warnings.append(f"Site URL is set to '{site_url}'. Ensure to update it if you use a custom domain.")
            
            email = data.get("email", "")
            if email == "hello@cooktools.app" or not email:
                warnings.append(f"Editorial contact email is placeholder: '{email}'.")
        except Exception as e:
            errors.append(f"Error parsing content/settings.json: {str(e)}")

    # 2. Check for fake AggregateRating or illegal Schema keywords
    for dirpath, _, filenames in os.walk(os.path.join(ROOT, "app")):
        for filename in filenames:
            if filename.endswith((".tsx", ".ts", ".js")):
                filepath = os.path.join(dirpath, filename)
                try:
                    with open(filepath, "r", encoding="utf-8") as f:
                        content = f.read()
                    if "AggregateRating" in content or "ratingValue" in content:
                        # Ensure it's not a mock schema generator
                        if "reviewCount" in content and "dummy" not in filename:
                            warnings.append(f"File {os.path.relpath(filepath, ROOT)} contains rating references. Make sure reviews are authentic and not simulated.")
                except Exception as e:
                    pass

    # 3. Print report
    print("==================================================")
    print("      COOKTOOLS SEO & ADSENSE AUDIT REPORT        ")
    print("==================================================")
    if errors:
        print("\n[ERRORS - CRITICAL SECTORS]:")
        for err in errors:
            print(f" - {err}")
    
    if warnings:
        print("\n[WARNINGS - REMEDIATION REQUIRED]:")
        for warn in warnings:
            print(f" * {warn}")

    if not errors and not warnings:
        print("\nAll automated checks passed successfully! Site is in highly optimized shape for launch.")
        return 0
    else:
        print("\nAudit completed with findings.")
        return 1

if __name__ == "__main__":
    sys.exit(audit())
