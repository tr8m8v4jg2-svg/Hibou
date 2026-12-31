#!/bin/bash
# Installe de quoi enregistrer la lettre du matin (~/vox-env).
# Le téléchargement du modèle demande : export HF_HUB_DISABLE_XET=1
set -euo pipefail
python3 -m venv "$HOME/vox-env"
"$HOME/vox-env/bin/pip" install -q voxcpm soundfile librosa num2words
echo "Installation prête"
