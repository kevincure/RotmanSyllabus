Rotman syllabus handler - Kevin Bryan, Aug 2026

<img width="1919" height="985" alt="image" src="https://github.com/user-attachments/assets/c80e8416-5d81-45e2-bff7-94a87c9e37bb" /><img width="1912" height="987" alt="image" src="https://github.com/user-attachments/assets/a333352a-a2f7-424e-b87a-7f5325154286" />

<p>Syllabus builder for Rotman. Handles commerce and grad programs. Boilerplate language and syllabus format can be chosen to match either. Uses Gemini to pull in prior term syllabi and fill in any common language, as well as simple interface to request necessarily-changed content.</p>

app.js, index.html, styles.css is frontend; can be run locally
<br>ai_settings.txt has the settings; once you pull to backend, I would use gemini-3.7-flash or gpt-5.6-terra, and pull the key to your secrets. The app.js can already handle this so it's like five minutes of work
<br>template_commerce.txt and template_graduate.txt are jsons with the common template language and "requirements" for each program. These can be updated annually without changing the code
<br>Logos are also here in the folder.
<br>If you want to run locally and to update an older syllabus, you just need your own Gemini key. The free tier is sufficient for an individual professor.
<br>AI cost per syllabus is like a penny.
<br>If you have an older syllabus, in either a grad format or a commerce format, the code "translates" as well as it can. It also includes and asks for precisely what appears on the syllabus (e.g., Bloom taxonomy doesn't appear)
<br>The review before download checks for any boilerplate language that is "non-standard" as a warning, and also runs through a bunch of other checks on things like missing due dates and so on.
<br>Autosaves into localstorage as you work, so currently doesn't hit server-side at all for privacy. To run this server-side you wouldn't need to do anything extra; if you wanted to like to Hub when people click through, to grab class metadata, that is trivial, but I don't think it's worth the effort.
