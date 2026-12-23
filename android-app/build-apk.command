#!/bin/zsh
# Double-click to build a new version of the Android app after changing the study site.
#
# - Bumps the version number in version.properties.
# - Writes ../downloads/CertPrep.apk and ../downloads/version.json.
# Then upload the downloads folder to your update host. Installed apps see the
# new version on their next launch.
#
# Needs the signing key in ~/.certprep (back it up: losing it means phones can't update).
set -e
cd "$(dirname "$0")"
export ANDROID_HOME=/opt/homebrew/share/android-commandlinetools
echo "sdk.dir=$ANDROID_HOME" > local.properties

CODE=$(( $(grep '^versionCode=' version.properties | cut -d= -f2) + 1 ))
NAME="1.$CODE ($(date +%Y-%m-%d))"
printf "versionCode=%s\nversionName=%s\n" "$CODE" "$NAME" > version.properties

python3 sync_assets.py
gradle --no-daemon -q assembleRelease
cp app/build/outputs/apk/release/app-release.apk CertPrep.apk
mkdir -p ../downloads
cp CertPrep.apk ../downloads/CertPrep.apk
printf '{"versionCode": %s, "versionName": "%s", "apk": "CertPrep.apk"}\n' "$CODE" "$NAME" > ../downloads/version.json

echo ""
echo "Built version $NAME"
echo "  ../downloads/CertPrep.apk"
echo "  ../downloads/version.json"
echo "Next: run the S3 sync + invalidation from HOSTING.md to publish it."
