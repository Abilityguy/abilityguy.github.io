/*
  assets/js/sidenotes.js

  Turns kramdown Markdown footnotes into margin notes ("sidenotes").

  You write normal footnotes in Markdown:
      The square is elementwise.[^1]
      [^1]: Bias correction divides by $$1-\beta^t$$.

  kramdown outputs a superscript link in the text plus a list of notes at
  the bottom. This script copies each note next to its reference and removes
  the list at the bottom. CSS then puts the note in the right margin on wide
  screens and as an indented aside on phones.
  Without JavaScript, readers just get normal footnotes at the bottom.

  Class names are written out in full ("sidenote", "sidenote-number",
  "sidenote-ref") so the purgecss step in the deploy workflow keeps them.
*/
document.addEventListener("DOMContentLoaded", function () {
  var list = document.querySelector(".essay .footnotes");
  if (!list) return;

  var refs = document.querySelectorAll('.essay a.footnote, .essay a[role="doc-noteref"]');
  refs.forEach(function (link) {
    var id = decodeURIComponent((link.getAttribute("href") || "").slice(1));
    var item = document.getElementById(id);
    if (!item) return;

    var number = link.textContent.trim();
    var sup = link.closest("sup") || link;

    // Build the note: <span class="sidenote"><span class="sidenote-number">1</span> …</span>
    var note = document.createElement("span");
    note.className = "sidenote";
    note.setAttribute("role", "note");
    note.innerHTML = item.innerHTML;

    // Drop the "↩" back-link.
    note.querySelectorAll('a.reversefootnote, a[role="doc-backlink"]').forEach(function (a) {
      a.remove();
    });
    // <p> can't sit inside another <p>, so turn the note's paragraphs into spans.
    note.querySelectorAll("p").forEach(function (p) {
      var span = document.createElement("span");
      span.className = "sidenote-para";
      span.innerHTML = p.innerHTML;
      p.replaceWith(span);
    });
    // Put the note's number at the start of its first line.
    var first = note.querySelector(".sidenote-para") || note;
    first.insertAdjacentHTML("afterbegin", '<span class="sidenote-number">' + number + "</span> ");

    // Keep the number in the text, but stop it jumping to the bottom of the page.
    var marker = document.createElement("sup");
    marker.className = "sidenote-ref";
    marker.textContent = number;
    sup.replaceWith(marker);
    marker.after(note);
  });

  list.remove();
});
