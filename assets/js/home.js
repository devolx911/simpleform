// selectors 
const post = document.getElementById("post-wrapper")

const userinfo=[
  {
    id: 5,
    username: "Chloe Baker",
    userProfileImage: "https://i.pravatar.cc/150?u=500",
    postImage: "https://picsum.photos/seed/500/600/400",
    writeUp: "Exploring the city's hidden gems! So much history here. 🏛️",
    timeOfPost: "2023-11-21T10:10:00.000Z",
    likes: 180,
    comments: 21
  },
  {
    id: 6,
    username: "Ethan Parker",
    userProfileImage: "https://i.pravatar.cc/150?u=601",
    postImage: "https://picsum.photos/seed/601/600/400",
    writeUp: "New home office setup complete. Ready for productivity! 🚀",
    timeOfPost: "2023-11-22T07:45:15.222Z",
    likes: 295,
    comments: 38
  },
  {
    id: 7,
    username: "Mia Thompson",
    userProfileImage: "https://i.pravatar.cc/150?u=702",
    postImage: "https://picsum.photos/seed/702/600/400",
    writeUp: "Weekend getaway with amazing views. Feeling refreshed. ⛰️",
    timeOfPost: "2023-11-23T16:30:50.111Z",
    likes: 450,
    comments: 67
  },
  {
    id: 8,
    username: "Noah Green",
    userProfileImage: "https://i.pravatar.cc/150?u=803",
    postImage: "https://picsum.photos/seed/803/600/400",
    writeUp: "Just adopted this little guy! Say hello to Buster. 🐶",
    timeOfPost: "2023-11-24T12:00:00.000Z",
    likes: 1200,
    comments: 250
  },
  {
    id: 9,
    username: "Olivia White",
    userProfileImage: "https://i.pravatar.cc/150?u=904",
    postImage: "https://picsum.photos/seed/904/600/400",
    writeUp: "Finally got that complex feature to work! Celebrate the small wins. 🎉 #coding",
    timeOfPost: "2023-11-25T09:55:30.999Z",
    likes: 155,
    comments: 15
  },
  {
    id: 10,
    username: "Liam Carter",
    userProfileImage: "https://i.pravatar.cc/150?u=1001",
    postImage: "https://picsum.photos/seed/1001/600/400",
    writeUp: "Morning run by the lake. Nature never disappoints. 🌅",
    timeOfPost: "2023-11-26T06:30:00.000Z",
    likes: 310,
    comments: 42
  },
  {
    id: 11,
    username: "Ava Martinez",
    userProfileImage: "https://i.pravatar.cc/150?u=1102",
    postImage: "https://picsum.photos/seed/1102/600/400",
    writeUp: "Brunch with the best people. 🥐☕",
    timeOfPost: "2023-11-26T14:10:45.000Z",
    likes: 520,
    comments: 67
  },
  {
    id: 12,
    username: "James Walker",
    userProfileImage: "https://i.pravatar.cc/150?u=1203",
    postImage: "https://picsum.photos/seed/1203/600/400",
    writeUp: "Late-night coding session. Debugging never sleeps. 💻",
    timeOfPost: "2023-11-26T23:59:59.000Z",
    likes: 190,
    comments: 21
  },
  {
    id: 13,
    username: "Sophia Hill",
    userProfileImage: "https://i.pravatar.cc/150?u=1304",
    postImage: "https://picsum.photos/seed/1304/600/400",
    writeUp: "The mountains were calling… so I went. 🏔️",
    timeOfPost: "2023-11-27T09:00:00.000Z",
    likes: 780,
    comments: 120
  },
  {
    id: 14,
    username: "Benjamin Lee",
    userProfileImage: "https://i.pravatar.cc/150?u=1405",
    postImage: "https://picsum.photos/seed/1405/600/400",
    writeUp: "New recipe turned out surprisingly good! 🍝",
    timeOfPost: "2023-11-27T18:28:40.000Z",
    likes: 260,
    comments: 33
  },
  {
    id: 15,
    username: "Grace Wilson",
    userProfileImage: "https://i.pravatar.cc/150?u=1506",
    postImage: "https://picsum.photos/seed/1506/600/400",
    writeUp: "Workshop day! Learned so much about digital art. 🎨",
    timeOfPost: "2023-11-28T11:40:00.000Z",
    likes: 430,
    comments: 55
  },
  {
    id: 16,
    username: "Lucas Adams",
    userProfileImage: "https://i.pravatar.cc/150?u=1607",
    postImage: "https://picsum.photos/seed/1607/600/400",
    writeUp: "Game night victory! 🏆",
    timeOfPost: "2023-11-28T20:15:10.444Z",
    likes: 110,
    comments: 12
  },
  {
    id: 17,
    username: "Ella Johnson",
    userProfileImage: "https://i.pravatar.cc/150?u=1708",
    postImage: "https://picsum.photos/seed/1708/600/400",
    writeUp: "The sky tonight was something else. 🌌",
    timeOfPost: "2023-11-29T02:45:00.000Z",
    likes: 670,
    comments: 80
  },
  {
    id: 18,
    username: "Henry Rivera",
    userProfileImage: "https://i.pravatar.cc/150?u=1809",
    postImage: "https://picsum.photos/seed/1809/600/400",
    writeUp: "Trying out film photography again. 📸",
    timeOfPost: "2023-11-29T13:22:30.150Z",
    likes: 240,
    comments: 18
  },
  {
    id: 19,
    username: "Victoria Chen",
    userProfileImage: "https://i.pravatar.cc/150?u=1900",
    postImage: "https://picsum.photos/seed/1900/600/400",
    writeUp: "Finished reading a fantastic novel. Highly recommend. 📚",
    timeOfPost: "2023-11-29T22:18:00.000Z",
    likes: 335,
    comments: 40
  },
  {
    id: 20,
    username: "Owen Brooks",
    userProfileImage: "https://i.pravatar.cc/150?u=2001",
    postImage: "https://picsum.photos/seed/2001/600/400",
    writeUp: "Coffee + coding = perfect combo ☕💻",
    timeOfPost: "2023-11-30T07:12:00.000Z",
    likes: 205,
    comments: 17
  },
  {
    id: 21,
    username: "Harper Diaz",
    userProfileImage: "https://i.pravatar.cc/150?u=2102",
    postImage: "https://picsum.photos/seed/2102/600/400",
    writeUp: "New painting dropped today! 🎨🖌️",
    timeOfPost: "2023-11-30T15:35:23.300Z",
    likes: 820,
    comments: 103
  },
  {
    id: 22,
    username: "Daniel Scott",
    userProfileImage: "https://i.pravatar.cc/150?u=2203",
    postImage: "https://picsum.photos/seed/2203/600/400",
    writeUp: "Finally got the bike tuned up. Trail ride incoming! 🚴",
    timeOfPost: "2023-11-30T19:00:00.000Z",
    likes: 144,
    comments: 14
  },
  {
    id: 23,
    username: "Zoe King",
    userProfileImage: "https://i.pravatar.cc/150?u=2304",
    postImage: "https://picsum.photos/seed/2304/600/400",
    writeUp: "Sunsets hit different lately. 🌇",
    timeOfPost: "2023-12-01T10:44:18.900Z",
    likes: 500,
    comments: 65
  },
  {
    id: 24,
    username: "Matthew Flores",
    userProfileImage: "https://i.pravatar.cc/150?u=2405",
    postImage: "https://picsum.photos/seed/2405/600/400",
    writeUp: "Just started learning guitar! 🎸",
    timeOfPost: "2023-12-01T14:22:00.000Z",
    likes: 280,
    comments: 25
  },
  {
    id: 25,
    username: "Aria Bennett",
    userProfileImage: "https://i.pravatar.cc/150?u=2506",
    postImage: "https://picsum.photos/seed/2506/600/400",
    writeUp: "City lights are unmatched. 🌃",
    timeOfPost: "2023-12-01T21:55:42.111Z",
    likes: 750,
    comments: 98
  },
  {
    id: 26,
    username: "Logan Hughes",
    userProfileImage: "https://i.pravatar.cc/150?u=2607",
    postImage: "https://picsum.photos/seed/2607/600/400",
    writeUp: "First snow of the season! ❄️",
    timeOfPost: "2023-12-02T06:11:00.000Z",
    likes: 330,
    comments: 44
  },
  {
    id: 27,
    username: "Scarlett Ramirez",
    userProfileImage: "https://i.pravatar.cc/150?u=2708",
    postImage: "https://picsum.photos/seed/2708/600/400",
    writeUp: "Throwback to an unforgettable vacation. 🌴",
    timeOfPost: "2023-12-02T14:40:10.000Z",
    likes: 960,
    comments: 140
  },
  {
    id: 28,
    username: "Jack Turner",
    userProfileImage: "https://i.pravatar.cc/150?u=2809",
    postImage: "https://picsum.photos/seed/2809/600/400",
    writeUp: "Trying out a new workout routine. Feeling great! 💪",
    timeOfPost: "2023-12-02T18:25:00.000Z",
    likes: 210,
    comments: 19
  },
  {
    id: 29,
    username: "Nora Patel",
    userProfileImage: "https://i.pravatar.cc/150?u=2900",
    postImage: "https://picsum.photos/seed/2900/600/400",
    writeUp: "Baked some cookies today. They turned out amazing! 🍪",
    timeOfPost: "2023-12-03T09:03:00.000Z",
    likes: 560,
    comments: 73
  },
  {
    id: 30,
    username: "Eli Morris",
    userProfileImage: "https://i.pravatar.cc/150?u=3001",
    postImage: "https://picsum.photos/seed/3001/600/400",
    writeUp: "Diving into a new project. Wish me luck! 🚀",
    timeOfPost: "2023-12-03T13:19:55.500Z",
    likes: 245,
    comments: 28
  },
  {
    id: 31,
    username: "Lily Murphy",
    userProfileImage: "https://i.pravatar.cc/150?u=3102",
    postImage: "https://picsum.photos/seed/3102/600/400",
    writeUp: "Movie night with cozy vibes. 🎬",
    timeOfPost: "2023-12-03T20:30:00.000Z",
    likes: 410,
    comments: 51
  },
  {
    id: 32,
    username: "Wyatt Hughes",
    userProfileImage: "https://i.pravatar.cc/150?u=3203",
    postImage: "https://picsum.photos/seed/3203/600/400",
    writeUp: "Learning how to skateboard… slowly. 🛹",
    timeOfPost: "2023-12-04T07:55:00.000Z",
    likes: 130,
    comments: 11
  },
  {
    id: 33,
    username: "Hannah Price",
    userProfileImage: "https://i.pravatar.cc/150?u=3304",
    postImage: "https://picsum.photos/seed/3304/600/400",
    writeUp: "Made some changes to my workspace. Loving it! ✨",
    timeOfPost: "2023-12-04T12:48:37.300Z",
    likes: 375,
    comments: 39
  },
  {
    id: 34,
    username: "Gabriel Mitchell",
    userProfileImage: "https://i.pravatar.cc/150?u=3405",
    postImage: "https://picsum.photos/seed/3405/600/400",
    writeUp: "Chess match ended in a draw—still a win in my book. ♟️",
    timeOfPost: "2023-12-04T19:00:00.000Z",
    likes: 222,
    comments: 20
  }
]


// add eventlister to display post to screen

let displayPost = ()=>{
    return (post.innerHTML = userinfo.map((x)=>{
        let {id,username,userProfileImage,postImage,writeUp,timeOfPost,likes,comments}=x;
        return`
            <div class="post-container">
                <div class="user-profile-follow">
                    <div class="user-profile">
                        <img src=${userProfileImage} alt="user-profile">
                        <div class="username-time">
                            <p>${username}</p>
                            <span>${timeOfPost}</span>
                        </div>
                    </div>
                    <div class="follow">
                        <button>+ Follow</button>
                    </div>
                </div>
                <div class="post-text">
                    <p></p>${writeUp}</p>
                </div>
                <div class="post-image">
                    <img src=${postImage} alt="">
                </div>
            </div>
        `
    }).join(""))
}

displayPost()
