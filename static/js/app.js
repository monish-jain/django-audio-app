async function fetchUser(id) {
    const res = await fetch(`/api/users/${id}/`);
    if (!res.ok) throw new Error('Failed to load user');
    return await res.json();
    }
function setAudioSrc(player, audioUrl) {
    if (!audioUrl) {
        player.style.display = 'none';
        player.removeAttribute('src');
        return;
        }
    player.style.display = 'block';
    player.src = audioUrl;
    player.load();
    }


document.getElementById('loadBtn').addEventListener('click', async () => {
    const id = document.getElementById('userId').value;
    const userCard = document.getElementById('userCard');
    const status = document.getElementById('status');
    status.textContent = '';
    try {
    const user = await fetchUser(id);
    document.getElementById('name').textContent = user.name;
    document.getElementById('email').textContent = user.email;
    document.getElementById('bio').textContent = user.bio || '';
    setAudioSrc(document.getElementById('player'), user.audio || null);
    userCard.style.display = 'block';
    } catch (err) {
    status.textContent = 'User not found or network error';
    userCard.style.display = 'none';
    }
    });


// handle upload
const uploadForm = document.getElementById('uploadForm');
uploadForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const id = document.getElementById('userId').value;
    const input = document.getElementById('audioInput');
    const status = document.getElementById('status');
    if (!input.files.length) { status.textContent = 'Select an audio file.'; return; }


    const formData = new FormData();
    formData.append('audio', input.files[0]);


    status.textContent = 'Uploading...';
    try {
        const res = await fetch(`/api/users/${id}/upload_audio/`, {
            method: 'POST',
            body: formData
        });
    if (!res.ok) throw new Error('Upload failed');
    const user = await res.json();
    setAudioSrc(document.getElementById('player'), user.audio || null);
    status.textContent = 'Upload successful.';
  } catch (err) {
    status.textContent = 'Upload failed: ' + err.message;
}
});