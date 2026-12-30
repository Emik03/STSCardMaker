#!/usr/bin/env bash
if [ -e assets/Kreon.eng.ttf ]; then
    mv assets/Kreon.ttf assets/Kreon.rus.ttf
    mv assets/Kreon-Bold.ttf assets/Kreon-Bold.rus.ttf
    mv assets/Kreon.eng.ttf assets/Kreon.ttf
    mv assets/Kreon-Bold.eng.ttf assets/Kreon-Bold.ttf
    echo "Switched from Russian -> English"
else
    mv assets/Kreon.ttf assets/Kreon.eng.ttf
    mv assets/Kreon-Bold.ttf assets/Kreon-Bold.eng.ttf
    mv assets/Kreon.rus.ttf assets/Kreon.ttf
    mv assets/Kreon-Bold.rus.ttf assets/Kreon-Bold.ttf
    echo "Switched from English -> Russian"
fi
