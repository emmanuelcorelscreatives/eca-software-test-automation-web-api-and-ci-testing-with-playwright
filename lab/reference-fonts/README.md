# Reference font assets

Unmodified DejaVu Sans regular and bold are supplied with their original notices
in LICENSE.txt. These files are reference assets, not an automatic font install.
The reviewed screenshot used the matching system-installed fonts on Ubuntu
24.04.5 x86_64. The app requests the installed family `DejaVu Sans`; merely
extracting these files does not make a different OS renderer equivalent.

Regular SHA-256: ae7b7855e115a5966d8b1b3f80f254ccc117ec86f9965e202ee2940453837280
Bold SHA-256: 5c1247acef7f2b8522a31742c76d6adcb5569bacc0be7ceaa4dc39dd252ce895

On a disposable Linux practice machine, `fc-match -f '%{file}\n' 'DejaVu Sans'`
and `fc-match -f '%{file}\n' 'DejaVu Sans:style=Bold'` identify resolved files;
compare with `sha256sum`. If fonts are missing, stop and obtain approved local
font setup on that machine. Do not install fonts or change services on a shared
host as part of this exercise. No host modifications were performed to package
these assets. See ../quality-lessons.md for the full rendering contract.
