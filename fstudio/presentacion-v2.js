'use strict';

const trigger = document.getElementById('show-film');
const dialog = document.getElementById('film');
const video = document.getElementById('film-video');
const message = document.getElementById('film-error');

trigger.addEventListener('click', () => {
  message.hidden = true;
  dialog.showModal();
  if (!video.hasAttribute('src')) video.src = video.dataset.src;
  video.play().catch(() => { /* Los controles permiten iniciar la reproducción. */ });
});

document.getElementById('close-film').addEventListener('click', () => dialog.close());
dialog.addEventListener('close', () => {
  video.pause();
  trigger.focus();
});
video.addEventListener('error', () => {
  message.hidden = false;
  video.removeAttribute('src');
});
