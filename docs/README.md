<!--
Jean-Paul KYOKYA with Almafrica — Take-Home Engineering Challenge
Repository: almafrica-mvp-project
Created: {{ 2026-08-5 }}
-->

> _“Give me six hours to chop down a tree, and I will spend the first four sharpening the axe.” — Abraham Lincoln._

<!-- Let's think about how best to implement this project. Let's Go! -->

---

# Jean-Paul KYOKYA with Almafrica — Take-Home Engineering Challenge
<b>Start Date:</b> Wednesday, August 5th, 2025<br />
<b>Location:</b> Nairobi, Kenya<br />
<b>Project description:</b> Build a small application that shows how you understand a problem, make technical decisions, connect components, and communicate your reasoning.<br />

---

> "<b>People don't buy what you sell, or how you made it; they buy why you made it.</b>" — Simon Sinek

The purpose of this application extends beyond demonstrating authentication, authorization, and profile management. It is an opportunity to demonstrate how technical decisions can be driven by user experience rather than by technology alone.

We live in a world defined by speed and convenience. Paying bills, ordering groceries, advertising products, managing finances, and even receiving medical care have become increasingly digital. As digital experiences continue to compete for users' attention, businesses place significant emphasis on user retention and reducing churn.

One design assumption guided this project:

<b>The average user has a low tolerance for unnecessarily long digital processes.</b>

Whether this assumption is measured through conversion rates, funnel analytics, or user behavior studies, the underlying principle remains consistent: every additional step introduces friction, and friction increases the likelihood that a user abandons the journey before completing their goal.

As software engineers, our responsibility is not only to build systems that function correctly, but also to design experiences that minimize unnecessary effort while remaining secure, reliable, and intuitive.

Although the functional requirements of this project are intentionally simple—account creation, authentication, user profiles, profile images, welcome emails, and role-based access control—they can still be approached with a product mindset.

The guiding objective behind this implementation is simple:

<b>Reduce the number of interactions required for a new user to reach the application's primary value.</b>

To illustrate this philosophy, imagine a user named <b>Zaïre</b> discovering the application.

<b>1. Click 1: Zaïre opens the application through a shared link.</b><br />
<b>2. Click 2: Rather than completing a lengthy registration form, he signs in using Google Single Sign-On, immediately creating his account and authenticating in a single action.</b><br />
<b>3. Click 3: After arriving on the landing page, a concise one-minute hero video communicates the product's value proposition. A clearly visible call-to-action allows him to begin a purchase immediately.</b><br />
<b>4.Click 4: His payment provider prompts for biometric confirmation (such as Face ID or fingerprint authentication). Once confirmed, the transaction is completed and recorded in the system.</b><br />

From discovery to purchase, the entire journey requires only four meaningful user interactions.

While the payment flow itself is outside the scope of this assessment, it serves as an architectural north star. Every design decision in this project is evaluated against the same question:

<b>Does this reduce friction for the user without compromising security, maintainability, or scalability?</b>

This philosophy influences choices such as using Google Single Sign-On to eliminate password fatigue, automatic profile creation after authentication, role-based authorization to separate administrative functionality cleanly, and asynchronous welcome emails that avoid delaying the user's experience.

Ultimately, this project is not simply about implementing required features. It is about demonstrating how engineering decisions can be guided by a clear product philosophy: helping users reach value as quickly and effortlessly as possible.

> I use click count as a proxy for friction rather than as a strict success metric. The goal is not to minimize clicks at any cost, but to eliminate unnecessary interactions while preserving clarity, trust, and security.