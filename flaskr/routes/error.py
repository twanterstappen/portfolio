from flask import Blueprint, render_template
from werkzeug.exceptions import HTTPException

bp = Blueprint('error', __name__)

@bp.app_errorhandler(HTTPException)
def general(error):
    response = error.get_response()
    title = "Page not found" if response.status_code == 404 else error.name
    response.set_data(render_template(
        "errors/general.html", error_code=response.status_code, error_title=title
    ))
    return response
