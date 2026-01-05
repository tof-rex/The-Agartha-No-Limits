// script.js
const SERVER_ID = '1454504133716349031';  // put your Discord server ID
const widgetUrl = `https://discord.com/api/guilds/${SERVER_ID}/widget.json`;

async function loadGuildWidget() {
  try {
    const response = await fetch(widgetUrl, { mode: 'cors' });
    if (!response.ok) throw new Error('Network response was not OK');
    const data = await response.json();

    // Populate channel list
    const channelsUl = document.querySelector('.channels-list');
    data.channels.forEach(ch => {
      const li = document.createElement('li');
      li.textContent = (ch.type === 0 ? '#' : '') + ch.name;
      channelsUl.appendChild(li);
    });

    // Populate member list (only online by default)
    const membersDiv = document.querySelector('.members-list');
    data.members.forEach(member => {
      if (member.status === 'offline') return;  // hide offline by default
      const div = document.createElement('div');
      div.classList.add('member-item');

      const status = document.createElement('span');
      status.classList.add('status-dot');
      status.classList.add(`status-${member.status}`);
      div.appendChild(status);

      const img = document.createElement('img');
      img.src = member.avatar_url;
      img.alt = member.username;
      div.appendChild(img);

      const span = document.createElement('span');
      span.textContent = member.username;
      span.classList.add('username');
      div.appendChild(span);

      membersDiv.appendChild(div);
    });

    // Toggle offline members
    document.getElementById('toggle-offline').addEventListener('click', () => {
      const offlineMembers = data.members.filter(m => m.status === 'offline');
      if (offlineMembersContainer.children.length === 0) {
        offlineMembers.forEach(member => {
          const div = document.createElement('div');
          div.classList.add('member-item');
          const status = document.createElement('span');
          status.classList.add('status-dot', 'status-offline');
          div.appendChild(status);
          const img = document.createElement('img');
          img.src = member.avatar_url;
          img.alt = member.username;
          div.appendChild(img);
          const span = document.createElement('span');
          span.textContent = member.username;
          span.classList.add('username');
          div.appendChild(span);
          offlineMembersContainer.appendChild(div);
        });
        document.getElementById('toggle-offline').textContent = 'Hide Offline';
      } else {
        offlineMembersContainer.innerHTML = '';
        document.getElementById('toggle-offline').textContent = 'Show Offline';
      }
    });

  } catch (err) {
    console.warn('Failed to fetch widget JSON (CORS blocked?), embedding iframe:', err);
    // Fallback: embed Discord widget iframe
    const container = document.querySelector('.container');
    container.innerHTML = `<iframe src="https://discord.com/widget?id=${SERVER_ID}&theme=dark"
      width="100%" height="500" allowtransparency="true" frameborder="0"
      sandbox="allow-popups allow-popups-to-escape-sandbox allow-same-origin allow-scripts">
    </iframe>`;
  }
}

loadGuildWidget();