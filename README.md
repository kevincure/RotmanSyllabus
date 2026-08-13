Rotman syllabus handler - Kevin Bryan, Aug 2026

app.js, index.html, styles.css is frontend; can be run locally
ai_settings.txt has the settings; once you pull to backend, I would use gemini-3.7-flash or gpt-5.6-terra, and pull the key to your secrets. The app.js can already handle this so it's like five minutes of work
template_commerce.txt and template_graduate.txt are jsons with the common template language and "requirements" for each program. These can be updated annually without changing the code
Logos are also here in the folder.
If you want to run locally and to update an older syllabus, you just need your own Gemini key. The free tier is sufficient for an individual professor.
AI cost per syllabus is like a penny.
If you have an older syllabus, in either a grad format or a commerce format, the code "translates" as well as it can. It also includes and asks for precisely what appears on the syllabus (e.g., Bloom taxonomy doesn't appear)
The review before download checks for any boilerplate language that is "non-standard" as a warning, and also runs through a bunch of other checks on things like missing due dates and so on.
Autosaves into localstorage as you work, so currently doesn't hit server-side at all for privacy. To run this server-side you wouldn't need to do anything extra; if you wanted to like to Hub when people click through, to grab class metadata, that is trivial, but I don't think it's worth the effort.
