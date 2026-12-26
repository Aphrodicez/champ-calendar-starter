# Guided checkpoints

Use this alongside [the student guide](mini.md) if your mentor gives you an exercise folder. Start with the README inside that folder. Compare each file with your version before copying any lines. Look for TODO. Predict the result, change one thing and show your mentor what happened.

## A. Find the heading

Find Workshop.title in both message files. Change only the value and switch languages. Compare one note in the browser with GET /notes. Show which code displays it and which code retrieves it.

## B. Fill in the owner

Draw a line from Event.userId to User.id. Fill in the missing relation field before generating the migration. Check with your mentor if a migration already exists. Replace both placeholder zeros in the service with the identity from the Guard. Use /practice to create an event as A. B should see an empty list on a fresh account.

## C. Connect the form

Sign in at /practice before opening /agenda in the same browser. Match each form name to the key read by FormData. Choose POST for new appointments and PATCH for edits. Change room 201 to 302, save and refresh. Show where the new room came from.

## D. Protect an event

Compare the new agenda page with your existing page and fill in the current-user endpoint. Apply the ownership exercise only inside the service's owner check. Keep writes blocked until you have compared the stored owner with the signed-in ID. Show that A can edit and B receives 403.

## E. Finish two assertions

Predict the results of an invalid partial update and another user's delete request. Replace the two placeholder status codes and run the tests again. Explain why the results differ. Follow your mentor through the production build. In the PR, explain what you completed, which files you received and where you still need help.
