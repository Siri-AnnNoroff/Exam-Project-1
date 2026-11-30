AI Usage Log
Date: 5 November 2026
Tool: Claude (Anthropic)
Project: Online shop, account pages (registration and login)
Files involved: account.js, login.html
Prompt / what I asked:
I shared my account.js (registration and login logic) and my login.html, and asked why my login wasn’t working. I asked the AI to only tell me where to look and not give me the answer.
What the AI did:
The AI confirmed the HTML form was fine and said the problem was in how the JavaScript runs on the login page. It gave me four things to investigate:

1. What document.querySelector("#registration-form") returns on the login page, and what the console error says.
2. What happens to the rest of the file, including the login listener, when a top-level statement throws in a module.
3. Whether submitBtn and showMessage point to elements that exist on the login page or only on the registration page.
4. Whether the login success path actually takes the user anywhere after “Logged in!”.
   It did not rewrite my code. It suggested starting with the browser console.
   How I used the output:
   I used the hints to debug my own code. I saw a TypeError in console from the queryselector #registration-form because that form doesn't exist. That stopped the rest of the script from loading and my submitBtn did nothing as a result. I fixed it by separating the login and the register.
   What I learned:
   I learned that if a script is run on multiple pages, all elements need to be present in both.
   Reflection:
   Asking for guidance instead of a solution meant I had to understand the problem myself. All code changes were written by me.
