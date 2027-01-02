#!/usr/bin/env bash
# Met le téléphone (site/appli) et les 3 liens de site/installer à la version donnée. Le reste du site ne bouge pas.
# suivre.sh <version> <dossier préparé : version, appli/, _headers>   (à lancer à la racine du dépôt)
set -euo pipefail
v=${1:?}; p=${2:?}
stop(){ echo "::error::Le site n’a pas changé : $1"; exit 1; }
[[ $v =~ ^[0-9]+\.[0-9]+\.[0-9]+$ ]] || stop "version illisible"
[[ $(cat "$p/version" 2>/dev/null) == "$v" ]] || stop "le téléphone n’a pas été préparé pour la $v (branche pret)"
[[ -f $p/appli/index.html && -f $p/_headers && -f site/robot/index.html ]] || stop "il manque des fichiers"
grep -q 'robot:"https://lebureauducoach.fr/robot/"' "$p/appli/js/config.js" || stop "anti-robot absent, personne ne pourrait se connecter"
[[ ! -e $p/appli/js/complet.js ]] || stop "c’est la version de Maxime, jamais en ligne"
i=site/installer/index.html
sed -E -i "s#(releases/download/v)[0-9.]+(/Bureau-du-Coach-[A-Za-z0-9-]+-)[0-9]+\.[0-9]+\.[0-9]+(\.(exe|zip))#\1$v\2$v\3#g" $i
[[ $(grep -oE "releases/download/v$v/Bureau-du-Coach-(Windows|Mac|Mac-macOS-11-et-plus)-$v\.(exe|zip)" $i | sort -u | wc -l) == 3 ]] || stop "les 3 liens de téléchargement ne sont pas bons"
rm -rf site/appli; cp -r "$p/appli" site/appli; cp "$p/_headers" site/_headers
echo "Site et téléphone prêts : $v"
