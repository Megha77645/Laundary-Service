# WashWorks — Laundry Booking Website

This is a website I built for a laundry service. The idea is simple —
people can come to the site, look at the different laundry services
available (like wash & fold, dry cleaning, ironing, etc.), pick the ones
they want, and book a pickup.

## How it works

When someone visits the site, they see all the services listed with
their prices. If they want something, they just click "Add Items" and
it shows up in a cart on the side, along with the total price updating
automatically. They can remove things too if they change their mind.

Once they're happy with what's in the cart, they fill in their name,
email, and phone number, and hit "Book Now". At that point, I've
connected it to a service called EmailJS, which sends me an email
straight away with all their booking details — what they ordered, how
much it costs, and how to contact them. The user also sees a "Thank you"
message on the screen so they know it went through.

There's also a small newsletter section at the bottom in case someone
just wants to stay updated without booking anything right now.

## Why I built it this way

I kept it as a plain HTML, CSS, and JavaScript site — no backend, no
database. Everything the user sees (the cart, the total, the form
checks) happens right there in the browser with JavaScript. The only
outside thing I used is EmailJS, since that lets me actually receive
real emails without needing to set up a server myself. This also makes
it easy to host for free.

## What's in the project

- `index.html` — all the content and structure of the page
- `style.css` — how everything looks, including how it adjusts on
  phones and tablets
- `script.js` — the cart logic, form validation, and the part that
  sends the email
- `favicon.svg` — the little icon you see in the browser tab

## How to run it

There's nothing to install — just open `index.html` in a browser and
it works.

## How I set up the email part

I used [EmailJS](https://www.emailjs.com) since it lets a website send
emails without needing a backend. I connected my Gmail to it, made a
template for the booking emails, and then put my keys into `script.js`
so it knows where to send things. If someone else wants to use this
project, they'd just need to do the same — sign up on EmailJS, connect
their email, and paste their own keys into the top of `script.js`.

## Where it's hosted

I deployed it on Netlify, and connected it to this GitHub repo 
