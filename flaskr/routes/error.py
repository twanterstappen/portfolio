from flask import render_template, Blueprint, request, g
from werkzeug.exceptions import HTTPException

bp = Blueprint('error', __name__)

# Catch remaining errors


@bp.app_errorhandler(Exception)
def general(error):
    error_code = str(error)[:3]
    if error_code == '404':
        g.path = request.path

    g.error = error
    g.error_code = error_code
    page = render_template("errors/general.html")
    if isinstance(error, HTTPException):
        response = error.get_response()
        response.set_data(page)
        return response
    return page, 500
