/**
 * Exposes the legacy global libraries the rest of the (pre-ESM) scripts rely on.
 * Kept in its own module so these globals are assigned before any dependent
 * side-effect import (e.g. bootstrap-sass, AdminLTE, plugins) is evaluated.
 */
import _ from 'lodash';
import $ from 'jquery';
import Vue from 'vue';
import axios from 'axios';

window._ = _;
window.$ = window.jQuery = $;
window.Vue = Vue;
window.axios = axios;

window.axios.defaults.headers.common = {
    'X-CSRF-TOKEN': window.Laravel ? window.Laravel.csrfToken : null,
    'X-Requested-With': 'XMLHttpRequest',
};
