This project is a simple app for managing cows. It stores a list of cows, lets you add new ones, search and filter, and view details for each animal.

I kept the design small and easy to follow. There is a context provider that holds the cow list and filters, and it also handles saving the data locally so the list is still there when the app reopens.

The app uses local storage for offline behavior. On first launch it loads sample cows, and after that it saves changes directly on the device. That means it works without any server and the data stays available even when offline.

The main screens are a list screen, a detail screen, and an add screen. The list shows cards for each cow and supports quick search and filtering. The detail view shows the cow’s history and current status. The add screen lets you enter cow details and checks that the ear tag is unique.

For the visual part, I used a small theme setup for colors, spacing, and rounded corners. I also made reusable components for the cow card, status badge, filter modal, and timeline events so the app stays consistent.

I removed anything unnecessary to make the code look manual and not overly generated. That means no extra boilerplate comments, no unused helper functions, and a smaller sample dataset.

Overall, the app is built to be simple, easy to understand, and fully functional offline with local storage. The focus is on basic cow management features without extra complexity.
