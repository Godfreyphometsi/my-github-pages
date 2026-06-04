const poems = {
  Love: [
    {
      title: "Morning Letter",
      author: "GODFREY PHOMETSI",
      summary: "A gentle poem about everyday devotion.",
      body: `I left your name beside the cup,
where steam made silver rings.
The window learned the shape of dawn,
and every small thing sings.

No trumpet calls the heart awake,
no banners fill the sky.
Love is the bread set warm on plates,
the lamp you leave nearby.`
    },
    {
      title: "Hands",
      author: "GODFREY PHOMETSI",
      summary: "A quiet portrait of trust.",
      body: `Your hands remember what I lose:
the key, the road, the tune.
They fold my worry into cloth
and hang it in the moon.

When evening gathers at the door,
they do not ask for proof.
They simply build a softer room
beneath the listening roof.`
    },
    {
      title: "Near",
      author: "GODFREY PHOMETSI",
      summary: "A short piece about closeness without noise.",
      body: `The world went on with all its bells,
its engines, rain, and news.
I heard your breathing next to mine
and knew what I would choose.

Not louder days, not brighter rooms,
not crowns the proud can see.
Just this: your shoulder touching mine,
and time sitting quietly.`
    }
  ],
  Hope: [
    {
      title: "Small Green Fire",
      author: "GODFREY PHOMETSI",
      summary: "Hope as a stubborn, living spark.",
      body: `Under the stone, a root keeps count
of every drop of rain.
It does not curse the heavy dark
or bargain with the pain.

It waits, then lifts a green-lit hand
through gravel, dust, and wire.
The smallest leaf can still become
a room of living fire.`
    },
    {
      title: "After Rain",
      author: "GODFREY PHOMETSI",
      summary: "A poem for starting again.",
      body: `The street is washed. The gutters hum.
Clouds loosen into blue.
A bird rehearses one clear note
as if the world were new.

I step around the broken branch
and feel the morning mend.
Hope is not the storm's defeat,
but walking out again.`
    },
    {
      title: "Lantern Lesson",
      author: "GODFREY PHOMETSI",
      summary: "A reminder that light can travel.",
      body: `A lantern does not own the road
or promise there is no night.
It only gives the next few steps
a pocket full of light.

So carry what you have, my friend,
however thin the flame.
The dark has many clever doors,
but dawn knows every name.`
    }
  ],
  Pain: [
    {
      title: "Blue Room",
      author: "GODFREY PHOMETSI",
      summary: "A tender look at grief and stillness.",
      body: `I keep the chair where silence sat
and spoke with folded hands.
The clock walks circles on the wall;
the window understands.
Pain is a room I did not choose,
but still I sweep the floor.
One day I may unlock the light
and leave through my own door.`
    },
    {
      title: "Bruise Map",
      author: "GODFREY PHOMETSI",
      summary: "A poem about survival in the body.",
      body: `The body keeps a private map
of storms that crossed the skin.
Some roads are tender to the touch,
some bridges cave within.

Yet blood is patient, bone is wise,
and breath returns by name.
I am more than where it hurt.
I am the one who came.`
    },
    {
      title: "Unsent",
      author: "GODFREY PHOMETSI",
      summary: "For words that have nowhere to land.",
      body: `I wrote a sentence made of salt
and sealed it with my teeth.
It sank into the quiet drawer
where old apologies sleep.

Some sorrow never finds a mouth,
some thunder stays below.
Still, even letters never sent
can teach the heart to grow.`
    }
  ],
  Regret: [
    {
      title: "The Door I Closed",
      author: "GODFREY PHOMETSI",
      summary: "A reflection on missed chances.",
      body: `The door I closed still knows my hand.
It keeps the print of me.
At night I hear its patient hinge
inside my memory.

I cannot walk the hallway back
or make the old choice new.
I can only face the open doors
and enter cleanly through.`
    },
    {
      title: "Late Reply",
      author: "GODFREY PHOMETSI",
      summary: "A poem about what was left unsaid.",
      body: `Your message waited like a cup
gone cold beside the bed.
I spent my courage foolishly
on things I never said.

Now every word arrives too late,
well dressed and out of time.
Regret is mail without a house,
a bell without a chime.`
    },
    {
      title: "Ashes Learn",
      author: "GODFREY PHOMETSI",
      summary: "A closing poem about remorse and repair.",
      body: `I burned the bridge with shaking hands,
then mourned the missing road.
The river carried sparks away;
the blackened timbers glowed.

From ash I learned a careful art:
to measure, mend, and stay.
The past cannot be unlit,
but it can light the way.`
    }
  ]
};

const qs = (selector) => document.querySelector(selector);
const qsa = (selector) => [...document.querySelectorAll(selector)];

function saveUser(user) {
  localStorage.setItem("poemHouseUser", JSON.stringify(user));
  localStorage.setItem("poemHouseLoggedIn", "true");
}

function getUser() {
  try {
    return JSON.parse(localStorage.getItem("poemHouseUser"));
  } catch {
    return null;
  }
}

function redirectToHome() {
  window.location.href = "home.html";
}

function redirectToLogin() {
  window.location.href = "index.html";
}

function initAuthForms() {
  const loginForm = qs("#loginForm");
  const signupForm = qs("#signupForm");

  if (loginForm) {
    loginForm.addEventListener("submit", (event) => {
      event.preventDefault();
      loginForm.classList.add("was-validated");

      if (!loginForm.checkValidity()) return;

      const email = qs("#loginEmail").value.trim();
      const password = qs("#loginPassword").value;
      const user = getUser();
      const message = qs("#loginMessage");

      if (!user) {
        message.textContent = "No account found. Redirecting to signup...";
        setTimeout(() => {
          window.location.href = "signup.html";
        }, 900);
        return;
      }

      if (user.email !== email || user.password !== password) {
        message.textContent = "Email or password is incorrect.";
        return;
      }

      localStorage.setItem("poemHouseLoggedIn", "true");
      message.textContent = "Success. Opening the poem library...";
      setTimeout(redirectToHome, 700);
    });
  }

  if (signupForm) {
    signupForm.addEventListener("submit", (event) => {
      event.preventDefault();
      signupForm.classList.add("was-validated");

      if (!signupForm.checkValidity()) return;

      saveUser({
        name: qs("#signupName").value.trim(),
        email: qs("#signupEmail").value.trim(),
        password: qs("#signupPassword").value
      });

      qs("#signupMessage").textContent = "Account created. Opening the poem library...";
      setTimeout(redirectToHome, 700);
    });
  }
}
function renderPoemList(topic) {
  const list = qs("#poemList");
  const topicPoems = poems[topic];

  qs("#topicKicker").textContent = topic;
  qs("#poemCount").textContent = `${topicPoems.length} poems`;

  list.innerHTML = topicPoems
    .map((poem, index) => `
      <button class="poem-card ${index === 0 ? "active" : ""}" data-topic="${topic}" data-index="${index}">
        <h3>${poem.title}</h3>
        <p>${poem.summary}</p>
      </button>
    `)
    .join("");

  qsa(".poem-card").forEach((card) => {
    card.addEventListener("click", () => {
      qsa(".poem-card").forEach((item) => item.classList.remove("active"));
      card.classList.add("active");
      displayPoem(card.dataset.topic, Number(card.dataset.index), true);
    });
  });

  displayPoem(topic, 0, false);
}

function displayPoem(topic, index, focusReader) {
  const poem = poems[topic][index];

  qs("#readerTopic").textContent = topic;
  qs("#readerTitle").textContent = poem.title;
  qs("#readerAuthor").textContent = `By ${poem.author}`;
  qs("#readerBody").textContent = poem.body;

  if (focusReader) {
    qs("#reader").focus({ preventScroll: true });
    qs("#reader").scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

function initLibrary() {
  if (!qs("#poemList")) return;

  if (localStorage.getItem("poemHouseLoggedIn") !== "true") {
    redirectToLogin();
    return;
  }

  qsa(".topic-btn").forEach((button) => {
    button.addEventListener("click", () => {
      qsa(".topic-btn").forEach((item) => item.classList.remove("active"));
      button.classList.add("active");
      renderPoemList(button.dataset.topic);
    });
  });

  qs("#logoutBtn").addEventListener("click", () => {
    localStorage.removeItem("poemHouseLoggedIn");
    redirectToLogin();
  });

  renderPoemList("Love");
}

document.addEventListener("DOMContentLoaded", () => {
  initAuthForms();
  initLibrary();
});