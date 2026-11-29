import pytest
import json
import re


def test_home(client):
    response = client.get('/')
    assert response.status_code == 200
    assert b"Ethical Hacker" in response.data
    
@pytest.mark.parametrize('path', [
    '/does-not-exist', '/missing/page', '/blog/missing-post', '/static/missing.css',
])
def test_unknown_url_returns_404(client, path):
    response = client.get(path)
    assert response.status_code == 404
    assert b'Page not found' in response.data
    assert 'Location' not in response.headers
    
def test_coming_soon(client):
    response = client.get('/coming-soon')
    assert response.status_code == 200
    assert b"Coming Soon" in response.data


def test_blog_archive_shows_empty_state(client):
    archive = client.get('/blogs', follow_redirects=True)
    assert archive.status_code == 200
    assert archive.request.path == '/blog'
    assert b'No posts yet.' in archive.data
    assert not re.search(r'href="/blog/[^"]+"', archive.get_data(as_text=True))


@pytest.mark.parametrize('path', ['/', '/achievements', '/contact', '/get-in-touch', '/coming-soon'])
def test_public_pages_have_valid_portrait_free_metadata(client, path):
    response = client.get(path)
    assert response.status_code == 200
    html = response.get_data(as_text=True)
    assert 'headshot-foto-Twan' not in html
    structured = re.search(r'<script type="application/ld\+json">(.*?)</script>', html, re.S)
    person = json.loads(structured.group(1))
    assert person['affiliation']['name'] == 'University of Amsterdam'
    assert 'Currently studying MSc Security and Network Engineering (OS3)' in person['affiliation']['description']


@pytest.mark.parametrize('path', ['/', '/achievements'])
def test_current_education_is_not_presented_as_an_award(client, path):
    html = client.get(path).get_data(as_text=True)
    education = re.search(r'<aside class="education-summary".*?</aside>', html, re.S).group(0)
    assert 'Current education' in education
    assert 'MSc Security and Network Engineering (OS3)' in education
    assert 'University of Amsterdam' in education
    assert 'Bachelor' not in html
    assert 'graduated' not in education.lower()


def test_manifest_has_no_portrait_screenshot(client):
    manifest = json.loads(client.get('/static/images/favicon/site.webmanifest', buffered=True).data)
    assert 'screenshots' not in manifest


def test_manifest_icons_are_served(client):
    manifest = json.loads(client.get('/static/images/favicon/site.webmanifest', buffered=True).data)
    for icon in manifest['icons']:
        response = client.get(icon['src'], buffered=True)
        assert response.status_code == 200
        assert response.mimetype == 'image/png'
        width, height = map(int, icon['sizes'].split('x'))
        assert int.from_bytes(response.data[16:20], 'big') == width
        assert int.from_bytes(response.data[20:24], 'big') == height
