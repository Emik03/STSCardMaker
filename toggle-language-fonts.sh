#!/usr/bin/env bash
path="$(dirname "$(realpath "$0")")"

if [ -e "$path/assets/Kreon.eng.ttf" ]; then
    mv "$path/assets/Kreon.ttf" "$path/assets/Kreon.rus.ttf"
    mv "$path/assets/Kreon-Bold.ttf" "$path/assets/Kreon-Bold.rus.ttf"
    mv "$path/assets/Kreon.eng.ttf" "$path/assets/Kreon.ttf"
    mv "$path/assets/Kreon-Bold.eng.ttf" "$path/assets/Kreon-Bold.ttf"
    echo "Switched from Russian -> English"
else
    mv "$path/assets/Kreon.ttf" "$path/assets/Kreon.eng.ttf"
    mv "$path/assets/Kreon-Bold.ttf" "$path/assets/Kreon-Bold.eng.ttf"
    mv "$path/assets/Kreon.rus.ttf" "$path/assets/Kreon.ttf"
    mv "$path/assets/Kreon-Bold.rus.ttf" "$path/assets/Kreon-Bold.ttf"
    echo "Switched from English -> Russian"
fi
