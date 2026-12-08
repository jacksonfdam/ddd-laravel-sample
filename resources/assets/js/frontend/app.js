/**
 * Loads all of this project's JavaScript dependencies (Vue and others) and
 * boots the frontend Vue application.
 */
import '../bootstrap';
import '../plugin/sweetalert/sweetalert.min.js';
import '../plugins.js';

import Vue from 'vue';
import Example from '../components/frontend/Example.vue';

Vue.component('example', Example);

new Vue({
    el: '#app',
});
