#!/bin/zsh
# Double-click this file to start the study server.
# History, quiz progress, and bookmarks will then work in ALL browsers.

cd "$(dirname "$0")"
PORT=8459
URL="http://localhost:$PORT/"

# Check if already running
if lsof -iTCP:$PORT -sTCP:LISTEN >/dev/null 2>&1; then
  echo "Already running at $URL"
  open "$URL"
  exit 0
fi

echo ""
echo "  ╭──────────────────────────────────────╮"
echo "  │  Study server running on $URL  │"
echo "  │  Keep this window open while studying │"
echo "  │  Press Ctrl+C or close to stop        │"
echo "  ╰──────────────────────────────────────╯"
echo ""

( sleep 1 && open "$URL" ) &
exec python3 -m http.server $PORT --bind 127.0.0.1
