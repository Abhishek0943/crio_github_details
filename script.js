const usernameEle = document.querySelector('.username-input');
const searchbtnEle = document.querySelector('.searchbtn');
const beforeSearchEle = document.querySelector('.before-search');
const afterSearchEle = document.querySelector('.after-search');
const renderedResultEle = document.querySelector('.rendered-result');


function getResult() {
  const getUsername = usernameEle.value;
  return getUsername;
}

async function fetchAPI() {
  const username = getResult();

  try {
    const response = await fetch(`https://api.github.com/users/${username}`);

    if(!response.ok) {
      throw new Error('Failed to fetch');
    }

    const res = await response.json();
    console.log(res);

     beforeSearchEle.classList.add('hide');
     afterSearchEle.classList.remove('hide');

    renderedResultEle.innerHTML = `
              <div class="rendered-left">
          <img src="${res.
avatar_url}" alt="">
        </div>
        <div class="rendered-right">
          <div class="rendered-names">
            <div class="username">${res.name}</div>
            <div class="userid">@${res.login}</div>
          </div>
          <div class="rendered-numbers">
            <div class="repos btn"><span>${res.public_repos}</span> Repos</div>
            <div class="followers btn"><span>${res.followers}</span> Followers</div>
            <div class="following btn"><span>${res.following}</span> Following</div>
          </div>
          <div class="rendered-details">
            <div class="location">${res.location}</div>
            <div class="work">@${res.company}</div>
            <div class="link"><a href="${res.blog}">${res.blog}</a></div>
            <div class="project"><a href="${res.html_url}">View on Github</a></div>
          </div>
        </div>
    `;
  } catch(error) {
    beforeSearchEle.classList.remove('hide');
    beforeSearchEle.innerHTML = 'Please enter a GitHub username.';
  }
}

searchbtnEle.addEventListener('click', fetchAPI);
usernameEle.addEventListener('keydown', (e) => {
  if(e.key === 'Enter') {
    fetchAPI();
  }
})