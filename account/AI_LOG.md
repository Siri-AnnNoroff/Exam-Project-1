AI Usage Log

Date: 28 October 2026
Tool: Claude (Anthropic)
Project: E-commerce store page content

What I asked: I asked Claude to write short content for five pages of my e-commerce store: Ordering, Returns, Privacy Policy, Cookie Policy, and Terms and Conditions.

What the AI produced: Claude wrote a document with sample text for all five pages. It used placeholders such as [Store Name], [email address] and [date], and example details such as a 30-day return window and delivery times.

How I used it: I replaced the placeholders with my store's details, changed the delivery and returns information to match my store, and edited the wording.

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

Date: 30 November 2026
What I asked: I asked Claude to write this AI log, and the fact that Claude wrote the log itself.

What the AI produced: Claude drafted this log entry, including this entry about itself.
What I did: checked that Claude's log was correct, edited the fields about what I did and learned.
