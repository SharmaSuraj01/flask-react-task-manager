from flask import Blueprint, request, jsonify
from app import db
from app.models.comment import Comment
from app.models.task import Task

comments_bp = Blueprint('comments', __name__)

@comments_bp.route('/tasks/<int:task_id>/comments', methods=['GET'])
def get_comments(task_id):
    Task.query.get_or_404(task_id)
    comments = Comment.query.filter_by(task_id=task_id).all()
    return jsonify([comment.to_dict() for comment in comments])

@comments_bp.route('/tasks/<int:task_id>/comments', methods=['POST'])
def create_comment(task_id):
    Task.query.get_or_404(task_id)
    data = request.get_json()
    
    comment = Comment(
        content=data['content'],
        task_id=task_id
    )
    db.session.add(comment)
    db.session.commit()
    return jsonify(comment.to_dict()), 201

@comments_bp.route('/tasks/<int:task_id>/comments/<int:comment_id>', methods=['GET'])
def get_comment(task_id, comment_id):
    Task.query.get_or_404(task_id)
    comment = Comment.query.filter_by(id=comment_id, task_id=task_id).first_or_404()
    return jsonify(comment.to_dict())

@comments_bp.route('/tasks/<int:task_id>/comments/<int:comment_id>', methods=['PUT'])
def update_comment(task_id, comment_id):
    Task.query.get_or_404(task_id)
    comment = Comment.query.filter_by(id=comment_id, task_id=task_id).first_or_404()
    data = request.get_json()
    
    comment.content = data.get('content', comment.content)
    db.session.commit()
    return jsonify(comment.to_dict())

@comments_bp.route('/tasks/<int:task_id>/comments/<int:comment_id>', methods=['DELETE'])
def delete_comment(task_id, comment_id):
    Task.query.get_or_404(task_id)
    comment = Comment.query.filter_by(id=comment_id, task_id=task_id).first_or_404()
    db.session.delete(comment)
    db.session.commit()
    return '', 204