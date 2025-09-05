const feed = document.getElementById("feed");
const modal = document.getElementById("comentariosModal");
const fecharModal = document.getElementById("fecharModal");
const listaComentarios = document.getElementById("listaComentarios");
const novoComentario = document.getElementById("novoComentario");
const enviarComentario = document.getElementById("enviarComentario");

let comentariosAtuais = [];
let videoAtual = null;

const videos = [
  "https://www.w3schools.com/html/mov_bbb.mp4",
    "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
      "https://media.w3.org/2010/05/sintel/trailer_hd.mp4"
      ];

      function shuffle(array) {
        return array.sort(() => Math.random() - 0.5);
        }

        function carregarVideos() {
          const lista = shuffle(videos);

            lista.forEach((url, i) => {
                const container = document.createElement("div");
                    container.className = "video-container";

                        const video = document.createElement("video");
                            video.src = url;
                                video.autoplay = i === 0;
                                    video.loop = true;
                                        video.muted = true;
                                            video.playsInline = true;

                                                const overlay = document.createElement("div");
                                                    overlay.className = "overlay";
                                                        overlay.innerHTML = `<h3>@usuario${i+1}</h3><p>Vídeo aleatório ${i+1}</p>`;

                                                            const actions = document.createElement("div");
                                                                actions.className = "actions";

                                                                    const like = document.createElement("div");
                                                                        like.className = "action-btn like";
                                                                            like.innerHTML = "❤️";
                                                                                like.addEventListener("click", () => {
                                                                                      like.classList.toggle("active");
                                                                                          });

                                                                                              const comment = document.createElement("div");
                                                                                                  comment.className = "action-btn";
                                                                                                      comment.innerHTML = "💬";
                                                                                                          comment.addEventListener("click", () => abrirComentarios(container));

                                                                                                              const share = document.createElement("div");
                                                                                                                  share.className = "action-btn";
                                                                                                                      share.innerHTML = "🔗";
                                                                                                                          share.addEventListener("click", () => {
                                                                                                                                navigator.clipboard.writeText(window.location.href);
                                                                                                                                      alert("Link do vídeo copiado!");
                                                                                                                                          });

                                                                                                                                              actions.appendChild(like);
                                                                                                                                                  actions.appendChild(comment);
                                                                                                                                                      actions.appendChild(share);

                                                                                                                                                          container.appendChild(video);
                                                                                                                                                              container.appendChild(overlay);
                                                                                                                                                                  container.appendChild(actions);

                                                                                                                                                                      container.dataset.comentarios = JSON.stringify([]); // lista de comentários por vídeo

                                                                                                                                                                          feed.appendChild(container);
                                                                                                                                                                            });

                                                                                                                                                                              feed.addEventListener("scroll", () => {
                                                                                                                                                                                  document.querySelectorAll("video").forEach(v => v.pause());

                                                                                                                                                                                      const containers = document.querySelectorAll(".video-container");
                                                                                                                                                                                          containers.forEach(c => {
                                                                                                                                                                                                const rect = c.getBoundingClientRect();
                                                                                                                                                                                                      if (rect.top >= 0 && rect.bottom <= window.innerHeight) {
                                                                                                                                                                                                              const vid = c.querySelector("video");
                                                                                                                                                                                                                      vid.play();
                                                                                                                                                                                                                            }
                                                                                                                                                                                                                                });
                                                                                                                                                                                                                                  });
                                                                                                                                                                                                                                  }

                                                                                                                                                                                                                                  function abrirComentarios(container) {
                                                                                                                                                                                                                                    videoAtual = container;
                                                                                                                                                                                                                                      comentariosAtuais = JSON.parse(container.dataset.comentarios);
                                                                                                                                                                                                                                        atualizarComentarios();
                                                                                                                                                                                                                                          modal.style.display = "flex";
                                                                                                                                                                                                                                          }

                                                                                                                                                                                                                                          function atualizarComentarios() {
                                                                                                                                                                                                                                            listaComentarios.innerHTML = "";
                                                                                                                                                                                                                                              comentariosAtuais.forEach(c => {
                                                                                                                                                                                                                                                  const div = document.createElement("div");
                                                                                                                                                                                                                                                      div.className = "comentario";
                                                                                                                                                                                                                                                          div.textContent = c;
                                                                                                                                                                                                                                                              listaComentarios.appendChild(div);
                                                                                                                                                                                                                                                                });
                                                                                                                                                                                                                                                                }

                                                                                                                                                                                                                                                                enviarComentario.addEventListener("click", () => {
                                                                                                                                                                                                                                                                  if (novoComentario.value.trim() !== "") {
                                                                                                                                                                                                                                                                      comentariosAtuais.push(novoComentario.value.trim());
                                                                                                                                                                                                                                                                          videoAtual.dataset.comentarios = JSON.stringify(comentariosAtuais);
                                                                                                                                                                                                                                                                              novoComentario.value = "";
                                                                                                                                                                                                                                                                                  atualizarComentarios();
                                                                                                                                                                                                                                                                                    }
                                                                                                                                                                                                                                                                                    });

                                                                                                                                                                                                                                                                                    fecharModal.addEventListener("click", () => {
                                                                                                                                                                                                                                                                                      modal.style.display = "none";
                                                                                                                                                                                                                                                                                      });

                                                                                                                                                                                                                                                                                      carregarVideos();