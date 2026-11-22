from flaskr.extensions import db
from flaskr.models import Project


def test_project_round_trip(app):
    with app.app_context():
        project = Project(title='Example', description='A portfolio project')
        db.session.add(project)
        db.session.commit()
        project_id = project.id
        db.session.remove()

        saved = db.session.get(Project, project_id)
        assert saved.title == 'Example'
        assert saved.description == 'A portfolio project'
