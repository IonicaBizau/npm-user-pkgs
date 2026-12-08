"use strict";

const request = require("jsonrequest");

const PAGE_SIZE = 250;

/**
 * npmUserPkgs
 * Fetch the packages created by the specified user.
 *
 * @name npmUserPkgs
 * @function
 * @param {String} username The npm username.
 * @param {Function} cb The callback function.
 */
module.exports = function npmUserPkgs (username, cb) {

    let pkgs = [];

    function doReq(from) {
        const reqUrl = `https://registry.npmjs.org/-/v1/search?text=maintainer:${encodeURIComponent(username)}&size=${PAGE_SIZE}&from=${from}`;
        request(reqUrl, (err, data) => {
            if (err) { return cb(err); }
            const objects = data && Array.isArray(data.objects) ? data.objects : [];
            pkgs = pkgs.concat(objects.map(c => c.package));
            if (objects.length && pkgs.length < data.total) {
                return doReq(pkgs.length);
            }
            cb(null, pkgs);
        });
    }

    doReq(0);
};
