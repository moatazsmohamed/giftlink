# GiftLink - User Stories

Format: **As a** \<role> **I want** \<goal> **so that** \<benefit>.
Each story also has acceptance criteria that can be copied into the GitHub issue template.

## Guest (not logged in)

1. **Browse gifts**
   As a guest, I want to see the list of available gifts so that I can find something interesting.
   - The gift list is loaded from the backend API and shows image, name, description, category and date added.
   - A placeholder is shown when a gift has no image.

2. **Search and filter gifts**
   As a guest, I want to search gifts by name and filter them by category, condition and age so that I only see relevant items.
   - Filters can be combined and the results update after pressing Search.

3. **Register**
   As a guest, I want to create an account with my name, email and password so that I can access member features.
   - The email must be valid and the password at least 6 characters.
   - An existing email shows an error message.

4. **Log in**
   As a guest, I want to log in with my email and password so that I can manage my profile.
   - Valid credentials store the JWT and redirect to the gift list.
   - Invalid credentials show an error message.

## Registered user

5. **View gift details**
   As a registered user, I want to open a gift's details page so that I can see its full information.
   - Details show image, category, condition, date added, age and description, plus the comments.
   - The page is only accessible when authenticated; otherwise it redirects to the login page.

6. **Update profile**
   As a registered user, I want to change my display name so that my profile stays up to date.
   - The new name is stored in the database and in the session.

7. **Review sentiment**
   As a registered user, I want comments to be scored by the sentiment service so that I can quickly see if a comment is positive or negative.
   - `POST /sentiment` with a sentence returns `{ sentimentScore, sentiment }`.

## Admin / developer

8. **Manage gifts**
   As a developer, I want to add gifts through the API so that the catalogue can grow.
   - `POST /api/gifts` stores a gift in MongoDB and returns it with 201.
