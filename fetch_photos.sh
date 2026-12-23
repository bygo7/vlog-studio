#!/bin/sh
# Downloads the free Wikimedia Commons photographs into site/images/, and the camping vlog (made by
# Vlog Studio from free Mixkit clips) from the live site into site/images/ and site/videos/.
# Photos and videos stay out of git (no media in the repo). Credits are in index.html's footer.
#   sh site/fetch_photos.sh
cd "$(dirname "$0")" && mkdir -p images
get() { [ -s "images/$1.jpg" ] || curl -sSfL -A "vlog-studio-site/1.0" -o "images/$1.jpg" "$2" || echo "could not download $1"; }
get metro-steps "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7a/Jules_and_Gabriel_at_the_Metro_entrance%2C_Alameda_Dom_Afonso_Henriques%2C_Lisbon%2C_Portugal_julesvernex2.jpg/1280px-Jules_and_Gabriel_at_the_Metro_entrance%2C_Alameda_Dom_Afonso_Henriques%2C_Lisbon%2C_Portugal_julesvernex2.jpg"
get metro-train "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d7/2025-08-06%2C_Lisbon_Metro_train_waiting_at_Santa_Apol%C3%B3nia.jpg/1280px-2025-08-06%2C_Lisbon_Metro_train_waiting_at_Santa_Apol%C3%B3nia.jpg"
get tram "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ae/Tram_28_at_Largo_de_Santa_Luzia_in_Lisbon%2C_20250606_1958_0419.jpg/1280px-Tram_28_at_Largo_de_Santa_Luzia_in_Lisbon%2C_20250606_1958_0419.jpg"
get alley "https://upload.wikimedia.org/wikipedia/commons/thumb/1/17/Alley_in_Gamla_Stan%2C_Stockholm.jpg/1280px-Alley_in_Gamla_Stan%2C_Stockholm.jpg"
get beach-dusk "https://upload.wikimedia.org/wikipedia/commons/thumb/5/58/Family_walking_at_the_evening%2C_cox%27s_bazar_.jpg/1280px-Family_walking_at_the_evening%2C_cox%27s_bazar_.jpg"
get market "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2f/Matin_ensoleill%C3%A9_au_march%C3%A9_de_la_Terrasse.jpg/1280px-Matin_ensoleill%C3%A9_au_march%C3%A9_de_la_Terrasse.jpg"
get father-son "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e4/Father_%26_Son_Sharing_Music_Skills.jpg/1280px-Father_%26_Son_Sharing_Music_Skills.jpg"
get kite "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fc/Child_playing_with_a_kite.jpg/1280px-Child_playing_with_a_kite.jpg"
get kneading "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5c/Baker_woman%27s_hands_kneading_bread_dough.jpg/1280px-Baker_woman%27s_hands_kneading_bread_dough.jpg"
get cargo-bike "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cb/Christiania_Winter_-_Cycling_in_Winter_in_Copenhagen_%283296897865%29.jpg/1280px-Christiania_Winter_-_Cycling_in_Winter_in_Copenhagen_%283296897865%29.jpg"
get estuary "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1f/Conwy_Estuary_at_dusk_-_geograph.org.uk_-_4556293.jpg/1280px-Conwy_Estuary_at_dusk_-_geograph.org.uk_-_4556293.jpg"
get sea-wall "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ac/Woman_sitting_near_the_Cais_das_Colunas_and_using_her_smartphone%2C_Pra%C3%A7a_do_Com%C3%A9rcio%2C_Lisbon%2C_Portugal_julesvernex2.jpg/1280px-Woman_sitting_near_the_Cais_das_Colunas_and_using_her_smartphone%2C_Pra%C3%A7a_do_Com%C3%A9rcio%2C_Lisbon%2C_Portugal_julesvernex2.jpg"
live="https://bygo7.github.io/vlog-studio"
mkdir -p videos
for f in images/film-poster.jpg images/style-vlog.jpg images/style-film.jpg images/style-funny.jpg \
  images/camp-sheet.jpg images/camp-road.jpg images/camp-pole.jpg images/camp-tent.jpg images/camp-eggs.jpg images/camp-bread.jpg \
  images/camp-pour.jpg images/camp-table.jpg images/camp-peak.jpg images/camp-trail.jpg images/camp-trees.jpg images/camp-selfie.jpg \
  images/camp-dusk.jpg images/camp-view.jpg \
  videos/camping-loop.mp4 videos/camping-full.mp4 videos/style-vlog.mp4 videos/style-film.mp4 videos/style-funny.mp4; do
  [ -s "$f" ] || curl -sSfL -o "$f" "$live/$f" || echo "could not download $f"
done
echo "photos in $(pwd)/images, videos in $(pwd)/videos"
