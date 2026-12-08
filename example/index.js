"use strict";

const userPackages = require("..");

userPackages("ionicabizau", (err, res) => {
    console.log(err || res);
});
// [ { name: 'anser',
//     keywords: [ 'ansi', 'html' ],
//     version: '2.4.0',
//     description: 'A low level parser for ANSI sequences.',
//     publisher: { username: 'ionicabizau', ... },
//     maintainers: [ { username: 'ionicabizau', ... } ],
//     license: 'MIT',
//     date: '...',
//     links: { homepage: '...', repository: '...', bugs: '...', npm: '...' } },
//   ... ]
