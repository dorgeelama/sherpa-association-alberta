# Calgary Sherpa Association

A static, responsive seven-page website using plain HTML, CSS and JavaScript.
This refactor preserves the original prototype's design, content, generated
imagery, filters, modal dialogs and demonstration forms, while separating
page layouts, reusable components and data.

## Run locally

Extract the source archive and open the calgary-sherpa-association folder in VS Code.
Use the Live Server extension (right-click index.html -> Open with Live Server),
or start a local HTTP server from the project folder:

    python -m http.server 8000

Then visit http://localhost:8000. Use a local HTTP server rather than double-clicking
index.html, because the events and committee pages fetch JSON data.

## Where to edit

- index.html: homepage.
- pages/: six standalone HTML pages, with their own page copy and links.
- components/navbar.js and footer.js: shared navigation and footer.
- components/event-card.js: reused event card layout.
- css/variables.css: colours and font families.
- css/layout.css: global defaults and page layout.
- css/components.css: navigation, buttons, cards, forms, dialogs, and imagery.
- css/responsive.css: breakpoint overrides and reduced-motion settings.
- js/main.js: common helpers, prototype form behavior, and committee data rendering.
- js/events.js: event listing, categories and detail dialog.
- js/gallery.js: gallery collection, filters and photo dialog.
- data/events.json: event records. Use unique permanent IDs. The events page derives
  its filter categories from the data; the homepage shows the first three records.
- data/committee.json: committee roles and display names.
- assets/: original generated images. The community grid contains six photo tiles:
  rockies, community, textile, losar, picnic, volunteer.

All paths are relative, so the same files can be deployed in a root directory or
a nested directory. Previous links such as index.html#events redirect to the new
pages/events.html route. No npm installation or build step is required.

## Deployment

Upload this whole folder (with index.html at the hosting root) to a static
hosting provider. For Cloudflare Pages, select no framework, use the project
root as the output directory, and use exit 0 as the build command.

## Prototype limitations

Association details, committee names, event dates and venues are placeholders.
The generated imagery is illustrative, not photos of actual members or events.
Membership and contact forms validate in the browser but do not save or transmit data.
Connect a real backend and replace draft content before public launch.
