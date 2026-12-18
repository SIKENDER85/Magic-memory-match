SK Games - GitHub upload ke liye taiyaar
========================================
Is folder mein koi doosra folder nahi hai. Saari files seedhi hain.

STEP 1 - Game files upload karo
  GitHub repository kholo > Add file > Upload files.
  Is folder ki saari files upload karo (README.txt aur build-apk.yml bhi chalega) > Commit changes.
  Purani files same naam se badal jayengi.

STEP 2 - APK banane ka file (sirf pehli baar)
  GitHub ko ye file ek khaas jagah par chahiye, isliye ise alag se banao:
  Add file > Create new file > naam mein ye likho:  .github/workflows/build-apk.yml
  (slash likhte hi folder apne aap ban jayenge) > is folder wali build-apk.yml ka poora content paste karo > Commit.
  Agar ye file pehle se bana chuke ho to dobara karne ki zaroorat nahi, bas step 1 karo.

STEP 3 - APK
  Actions tab > Build Android APK > Run workflow > 5-10 minute baad Artifacts se sk-games-apk download karo.

Files:
  index.html, style.css, levels.js, game.js, config.js  - game
  package.json, capacitor.config.json, icons.zip        - Android app ki settings aur icon
  build-apk.yml                                         - APK banane ke steps
