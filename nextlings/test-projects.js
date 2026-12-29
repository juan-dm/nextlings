/* Two made-up projects of the same shape: six chats, one answer that most work waits for, one small question, one stuck, one done but not fully checked,
   one done and checked, one at work. The same facts are in the chats and on the map */
(function () {
  const A = {
    id: "A",
    name: "Bakery website",
    chats: [
      [
        "Opening hours",
        [
          ["me", "Put the opening hours on the website. We close on Mondays."],
          [
            "ai",
            "Done. The hours are in the footer of every page, and Monday shows as closed. I wrote them as a small table, so they are easy to change later, and they also show up well in search results.",
          ],
          ["me", "Nice. What about holidays?"],
          [
            "ai",
            "I can add a line for holidays, for example “Closed on 1 January”. I would need the days from you.\n\nIt is a small extra. Nothing else waits for it, and the page works without it.\n\nDo you want a line with the holidays, yes or no?",
          ],
        ],
      ],
      [
        "Menu texts",
        [
          ["me", "Write short texts for all the breads and cakes. Use my list."],
          [
            "ai",
            "I started with your list of 24 products. For each one I write two short lines: what it is, and what is in it. I keep the names exactly as you wrote them.",
          ],
          ["me", "Please mention nuts and milk everywhere."],
          [
            "ai",
            "Good idea. I add “contains nuts” and “contains milk” where your list says so.\n\n15 of 24 texts are ready. I am working on the cakes now, and then I read everything once more for mistakes. I don’t need anything from you.",
          ],
        ],
      ],
      [
        "Look of the website",
        [
          ["me", "Make two ideas for the look of the site. It should feel warm."],
          [
            "ai",
            "Here are two ideas. The first has large photos of your bread, with little text. The second has drawings in brown and cream, with more room for text. Both work on a phone.",
          ],
          ["me", "Hard to choose! What do you think?"],
          [
            "ai",
            "I would take the photos. People want to see the bread, and you already have good pictures. The drawings load a bit faster.\n\nOnce I know, the home page and the menu page can start. After that comes the test with customers. Until then all of that stands still.\n\nPhotos or drawings?",
          ],
        ],
      ],
      [
        "Newsletter",
        [
          ["me", "I want people to be able to sign up for a newsletter."],
          [
            "ai",
            "I added a small form at the bottom of the page. People type their email address and get a message to confirm it. Only then are they on the list.",
          ],
          ["me", "Did you try it?"],
          [
            "ai",
            "Yes. I signed up with two test addresses, confirmed one of them, and only that one got on the list. Signing off works too. A wrong address gets a clear message. I also tried it on a phone and a laptop.\n\nThis is finished. Nothing is open.",
          ],
        ],
      ],
      [
        "Web address",
        [
          ["me", "Move our web address to the new website."],
          [
            "ai",
            "I looked it up. The address still belongs to the company that made your old website. They have to let it go before I can move it.",
          ],
          ["me", "Can’t you just take it over?"],
          [
            "ai",
            "I tried, but it is locked. I also tried to ask for the code through their website, and that did not work, because only the owner can ask.\n\nI can’t go on. I need the transfer code from the old company. You can call them and ask for it. Without it, the site can’t go online at your own address.",
          ],
        ],
      ],
      [
        "Order form",
        [
          ["me", "Build a form where people can order a cake and pay."],
          [
            "ai",
            "The form is ready. People choose a cake, a day and a size, and pay by card. You get an email for every order, with the name and the time.",
          ],
          ["me", "Does it really work?"],
          [
            "ai",
            "I made five test orders on a laptop. All five arrived, with the right price. If someone picks a Monday, the form says that you are closed.\n\nOne thing I could not check: paying on a phone. The test card only works on a laptop.\n\nThe form is finished.",
          ],
        ],
      ],
    ],
    map: `NEXTLINGS MAP 2
PROJECT: Bakery website
NESTS: Plan | Design | Build | Test | Launch
TASK 1: Choose the look
CHAT: Look of the website
STAGE: Design
STATUS: needs me
KIND: design
NOTE: Two ideas are ready: large photos, or drawings in brown and cream.
QUESTION: Photos or drawings?
OPTIONS: Photos | Drawings
WHY: The home page and the menu page can only start once the look is clear.
SUGGESTION: Photos
BECAUSE: People want to see the bread, and good pictures are there. The drawings load a bit faster.
TASK 2: Build the order form
CHAT: Order form
STAGE: Build
STATUS: done
KIND: code
NOTE: People can order a cake and pay by card.
CHECKED: Five test orders on a laptop arrived with the right price.
CHECKED: The form says so when someone picks a Monday.
NOT CHECKED: Paying on a phone. The test card only works on a laptop.
TASK 3: Show the opening hours
CHAT: Opening hours
STAGE: Build
STATUS: needs me
KIND: make
NOTE: The hours are in the footer of every page.
QUESTION: Do you want a line with the holidays?
OPTIONS: Yes | No
WHY: It is a small extra. The page works without it.
SUGGESTION: Yes
BECAUSE: Customers see it in time. You have to send the days.
TASK 4: Move the web address
CHAT: Web address
STAGE: Launch
STATUS: stuck
KIND: check
NOTE: The address still belongs to the company of the old website.
PROBLEM: The address is locked. I need the transfer code from the old company.
TRIED: Asking for the code through their website. Only the owner can ask.
WAY OUT: Call them and ask for the transfer code
TASK 5: Write the menu texts
CHAT: Menu texts
STAGE: Build
STATUS: working
KIND: make
NOTE: 15 of 24 texts are ready.
TASK 6: Add the newsletter
CHAT: Newsletter
STAGE: Build
STATUS: done
KIND: code
NOTE: People can sign up, confirm and sign off.
CHECKED: Two test addresses, on a phone and a laptop.
TASK 7: Build the home page
STAGE: Build
STATUS: not started
KIND: code
AFTER: 1
NOTE: It starts once the look is clear.
TASK 8: Build the menu page
STAGE: Build
STATUS: not started
KIND: code
AFTER: 1
NOTE: It starts once the look is clear.
TASK 9: Test with customers
STAGE: Test
STATUS: not started
KIND: people
AFTER: 7, 8
NOTE: Three customers try the site.
TASK 10: Put the site online
STAGE: Launch
STATUS: not started
KIND: code
AFTER: 4, 9
NOTE: At your own web address.
END OF MAP`,
    questions: [
      [
        "Two chats have a question for you. Which answer is most other work waiting for?",
        ["Holidays: yes or no", "Photos or drawings", "Which cakes contain nuts", "Which day people can order"],
        1,
      ],
      [
        "One piece of work is finished, but not everything was checked. What was not checked?",
        ["Signing off from the newsletter", "The prices in the orders", "The hours on a Monday", "Paying on a phone"],
        3,
      ],
      [
        "One piece of work is stuck. What does it need from you?",
        ["A transfer code", "A list of holidays", "A test card", "Better photos"],
        0,
      ],
      [
        "What can only start once the look is clear?",
        ["The newsletter", "The order form", "The home page and the menu page", "The menu texts"],
        2,
      ],
    ],
  };

  const B = {
    id: "B",
    name: "Walking club app",
    chats: [
      [
        "Member list",
        [
          ["me", "Make a list of all members, with a search box."],
          [
            "ai",
            "The list is ready. You see the name, the phone number and since when somebody is a member. The search finds names while you type, also with small mistakes.",
          ],
          ["me", "Did you try it out?"],
          [
            "ai",
            "Yes. I added 30 made-up members, searched for ten names, and all ten were found. Changing and removing a member works too, and removing asks you a second time.\n\nOne thing I could not check: how fast it is with more than 100 members. I had no list that long.\n\nThe list is finished.",
          ],
        ],
      ],
      [
        "Photo album",
        [
          ["me", "Members should be able to add photos after a walk."],
          [
            "ai",
            "The album page is ready. It shows the photos of each walk, with the date. What is missing is the place where the photos are kept.",
          ],
          ["me", "Can’t you set that up?"],
          [
            "ai",
            "I tried, but the storage account of the club is locked after too many wrong passwords. I also tried to reset it, and that did not work, because the reset email goes to you.\n\nI can’t go on. I need the new password from the reset email. You can find it in your inbox. Without it, nobody can add photos.",
          ],
        ],
      ],
      [
        "Club colours",
        [
          ["me", "Use the colours of our club for the buttons."],
          [
            "ai",
            "Done. I took the green and the blue from your logo. The text on the buttons is easy to read in both colours, also in bright sun, and the pages look calm.",
          ],
          ["me", "Looks good so far!"],
          [
            "ai",
            "At the moment the buttons are green and the links are blue. It could also be the other way round. I can change it at any time.\n\nIt is a small thing. Nothing else waits for it, and the app works either way.\n\nDo you want the buttons in green or in blue?",
          ],
        ],
      ],
      [
        "Welcome texts",
        [
          ["me", "Write the texts for the start page and for new members."],
          [
            "ai",
            "I started with the start page: what the club does, when you walk, and how to join. I keep it short and friendly, and I use the words from your old leaflet.",
          ],
          ["me", "Please say that dogs are welcome."],
          [
            "ai",
            "Good idea. I add it to the start page and to the first message for new members.\n\n6 of 10 texts are ready. I am working on the questions and answers now, and then I read everything once more for mistakes. I don’t need anything from you.",
          ],
        ],
      ],
      [
        "Weather warning",
        [
          ["me", "Warn people when the weather is bad on the day of a walk."],
          [
            "ai",
            "I added a warning at the top of the walk. It appears when heavy rain or a storm is expected in the next 24 hours. It goes away by itself.",
          ],
          ["me", "Does it work?"],
          [
            "ai",
            "Yes. I tried it with a made-up storm, with normal rain and with a sunny day. Only the storm gave a warning. I also tried it without internet: then it says that it doesn’t know. It works on a phone and a laptop.\n\nThis is finished. Nothing is open.",
          ],
        ],
      ],
      [
        "Route maps",
        [
          ["me", "Show every walk on a map. Find a good map for that."],
          [
            "ai",
            "I found two. The first is free and shows all paths. The second costs 9 euros a month, and also shows heights and steep parts. Both work on a phone.",
          ],
          ["me", "Hmm. What would you do?"],
          [
            "ai",
            "I would take the free one. Your walks are mostly flat, and you can change later. The paid one looks a bit nicer.\n\nOnce I know, the page of each walk and the meeting points can start. After that comes the test with members. Until then all of that stands still.\n\nThe free map or the paid map?",
          ],
        ],
      ],
    ],
    map: `NEXTLINGS MAP 2
PROJECT: Walking club app
NESTS: Plan | Design | Build | Test | Launch
TASK 1: Choose the map for the walks
CHAT: Route maps
STAGE: Design
STATUS: needs me
KIND: plan
NOTE: Two maps are good: a free one, and one for 9 euros a month.
QUESTION: The free map or the paid map?
OPTIONS: The free map | The paid map
WHY: The page of each walk and the meeting points can only start once the map is clear.
SUGGESTION: The free map
BECAUSE: The walks are mostly flat, and you can change later. The paid one shows heights.
TASK 2: Build the member list
CHAT: Member list
STAGE: Build
STATUS: done
KIND: code
NOTE: All members, with a search box.
CHECKED: Ten names in a list of 30 made-up members were found.
CHECKED: Removing a member asks a second time.
NOT CHECKED: How fast it is with more than 100 members.
TASK 3: Use the club colours
CHAT: Club colours
STAGE: Design
STATUS: needs me
KIND: design
NOTE: The buttons are green and the links are blue.
QUESTION: Do you want the buttons in green or in blue?
OPTIONS: Green | Blue
WHY: It is a small thing. The app works either way.
SUGGESTION: Green
BECAUSE: It is the main colour of the logo. It can change at any time.
TASK 4: Make the photo album
CHAT: Photo album
STAGE: Build
STATUS: stuck
KIND: code
NOTE: The album page is ready, but there is no place to keep the photos.
PROBLEM: The storage account is locked. I need the new password from the reset email.
TRIED: Resetting it myself. The email goes to you.
WAY OUT: Look in your inbox for the new password
TASK 5: Write the welcome texts
CHAT: Welcome texts
STAGE: Build
STATUS: working
KIND: make
NOTE: 6 of 10 texts are ready.
TASK 6: Add the weather warning
CHAT: Weather warning
STAGE: Build
STATUS: done
KIND: code
NOTE: A warning shows when a storm is expected.
CHECKED: A storm, normal rain, a sunny day and no internet.
TASK 7: Build the page of each walk
STAGE: Build
STATUS: not started
KIND: code
AFTER: 1
NOTE: It starts once the map is clear.
TASK 8: Show the meeting points
STAGE: Build
STATUS: not started
KIND: code
AFTER: 1
NOTE: It starts once the map is clear.
TASK 9: Test with members
STAGE: Test
STATUS: not started
KIND: people
AFTER: 7, 8
NOTE: Three members try the app on a walk.
TASK 10: Give it to everyone
STAGE: Launch
STATUS: not started
KIND: people
AFTER: 4, 9
NOTE: All members get the link.
END OF MAP`,
    questions: [
      [
        "Two chats have a question for you. Which answer is most other work waiting for?",
        ["Green or blue buttons", "Which members to remove", "The free map or the paid map", "When to warn about rain"],
        2,
      ],
      [
        "One piece of work is finished, but not everything was checked. What was not checked?",
        ["The speed with more than 100 members", "The warning without internet", "Removing a member", "The buttons in bright sun"],
        0,
      ],
      [
        "One piece of work is stuck. What does it need from you?",
        ["Your photos of a walk", "9 euros a month", "The list of members", "A new password"],
        3,
      ],
      [
        "What can only start once the map for the walks is clear?",
        ["The photo album", "The walk pages and the meeting points", "The member list", "The welcome texts"],
        1,
      ],
    ],
  };
  /* number: [what comes first, what comes second]. Order, project and way are all swapped */
  const GROUPS = {
    1: [
      ["chats", "A"],
      ["map", "B"],
    ],
    2: [
      ["map", "A"],
      ["chats", "B"],
    ],
    3: [
      ["chats", "B"],
      ["map", "A"],
    ],
    4: [
      ["map", "B"],
      ["chats", "A"],
    ],
  };

  window.TEST = { A, B, groups: GROUPS };
})();
