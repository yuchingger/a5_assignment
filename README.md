# A5
## Authors
Names: Yu-Ching Ger

Emails: yuchingg@uci.edu

Note: the README template uses the word "app" to mean the "website" OR "mobile app" you build for this project.

## Project Basics
1. What framework(s) did you use?
I use Ionic 8 with Angular, packaged as a native Android app with Capacitor. 
Libraries: 
- idb for saving recipes and bakes, and the Capacitor plugins Camera, Clipboard and Preferences.


2. How can we run your app? Let us know any packages that need to be installed, what folder to start in, and either what file to open or what command(s) to run.
npm install -g @ionic/cli
cd bake-journal
npm install
ionic serve

if want to run the app on Android, install Android Studio and JDK 21, start an emulator, and run:
npm run build
npx cap sync android
npx cap run android


3. How long, in hours, did it take you to complete this assignment?
20-25 hours


4. What online resources did you consult when completing this assignment? List specific URLs, and cite example queries given to any AI tools.
- course lecture slides
- Ionic components: https://ionicframework.com/docs/components
- Angular signals: https://angular.dev/guide/signals
- Capacitor Camera: https://capacitorjs.com/docs/apis/camera
- Capacitor Preferences: https://capacitorjs.com/docs/apis/preferences
- IndexedDB: https://github.com/jakearchibald/idb
- Chrome Lighthouse: https://developer.chrome.com/docs/lighthouse/accessibility/
- I used Claude to help me brainstorm app ideas, improve the UI design, help me to be able to know how implement features that i really want, and fix errors. 


5. What classmates or other individuals did you consult as part of this assignment? What did you discuss?
Only have talk with classmates when we done the poll ev to exchange ideas but other than that, i complete this assignment on my own.


## Requirements
### Overall
6. How many assignment points do you believe you completed (replace the *'s with your numbers)?

12/10
- 1/1 Styling
- 1/1 Re-used Component
- 1/1 Multiple pages
- 2/2 Interactivity
- 3/3 Advanced feature
- 2/2 Use of design/ accessibility principle (1 base + 1 bonus)
- 2/2 Overall compelling submission (1 base + 1 bonus)

### Part 1: Styling
7. In a couple of sentences, describe what **styling** you applied to your app to differentiate it from your framework's default components. Make sure to point out your colors, font, and other CSS property.

I wanted my app to look cute and cozy and make people feel like it is a personal baking notebook, so I used cream, dark brown, and cinnamon colors. I used Fraunces for titles, Nunito for body text, Pacifico for the app name, and Caveat for handwritten notes. I also used CSS to create lined paper backgrounds, rounded buttons, and pastel recipe cards.


### Part 2: Basic features
In a couple of sentences each, describe your app's ...

8. re-usable components.
I created three reusable components: PageHeader, RecipeRow, and BakeEntry. 
- PageHeader: used in different pages
- RecipeRow displays each saved recipe
- BakeEntry displays each baking record with its photo, rating, and notes. 
I also created reusable services to manage recipes, baking records, photos, and settings.

9. pages.
My app has three pages:
1. Recipes: View all saved recipes.
    - Recipe Detail: View ingredients, scale recipes, check off ingredients, and view notes from previous bakes.
    - Add/Edit Recipe: Add, edit, or delete recipes.
2. Journal: View previous baking records in chronological order.
    - Log a Bake: Upload a photo, add a rating, and write notes.
3. Settings
    - Adjust the text size.

10. interactive feature(s).
Users can scale recipes and update ingredient amounts and paste an entire ingredient list instead of entering each ingredient manually. They can also take or upload photos, rate their bakes, write notes, undo recipe deletions, and adjust the text size. I also added form validation to prevent users from saving incomplete information.


### Part 3: Advanced feature
11. What advanced feature did your app implement? In **about a paragraph**, describe the feature, making sure to justify how it meaningfully impacts the user experience.

I used Capacitor Camera to allow users to take photos of their bakes or upload photos from their albums. I also used IndexedDB to save recipes, photos, ratings, and notes so users can still access their information after closing the app. I start baking when I am 12,  I sometimes forget what I did differently or what went wrong the last time I made a recipe. So I added a feature that automatically displays the notes from the most recent bake as a sticky note on the recipe page, which can help users remember what they need to change the next time they bake. I also used Capacitor Preferences to save their text size settings.

### Part 4: Design & accessibility
12. In about a paragraph, describe the design or accessibility principle that your app demonstrates, making sure to justify both **WHY that principle mattered** to prioritize for your app specifically, and HOW that principle is demonstrated in your app's functionality.

Accessibility: Since users will use this app while baking, their phones might be placed on the kitchen counter, and their hands might be covered in flour. Therefore, I added a text size slider and made the buttons large and easy to tap. I also added alternative text for photos, screen reader support, and improved the color contrast based on Chrome Lighthouse results.

Good Mobile Design: I made the Recipes page the first screen so users can quickly access their recipes. I added an Undo button and form validation to prevent mistakes. Users can also paste an entire ingredient list instead of typing each ingredient manually. I followed mobile design conventions by using a bottom navigation bar, back buttons, and the device's native camera and photo picker.
