# Creator's Platform Postman Collection

A ready-to-import Postman collection and environment for the Creator's Platform API.

## Files included
- `CreatorPlatform.postman_collection.json` — collection with organized folders for Health, Authentication, Creators, Content, and Subscriptions.
- `CreatorPlatform.postman_environment.json` — environment variables for `baseUrl`, `authToken`, `refreshToken`, `userId`, `creatorId`, `contentId`, and `subscriptionId`.

## How to use
1. Open Postman.
2. Import `CreatorPlatform.postman_collection.json`.
3. Import `CreatorPlatform.postman_environment.json`.
4. Select the `CreatorPlatform Local` environment.
5. Run the requests in this order:
   1. `Ping API`
   2. `Register User`
   3. `Login`
   4. `Get Current User`
   5. `Create Creator Profile`
   6. `Create Content`
   7. `Get Content by ID`
   8. `Update Content`
   9. `Delete Content`
   10. `Create Subscription`
   11. `List Subscriptions`

## Notes
- Protected requests use `{{authToken}}` as a Bearer token.
- The environment saves IDs and tokens automatically after successful auth and creation requests.
- If your API uses different route names or JSON fields, update the request URLs and bodies accordingly.

## Customization
- Change `baseUrl` to your actual service address.
- If your login uses a different response shape, adapt the tests in `Login` and `Refresh Access Token`.
- If your backend uses a different creator/content path, update the route templates.
