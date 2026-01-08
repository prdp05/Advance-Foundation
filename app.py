from flask import Flask, render_template, request, jsonify, send_file
import os

app = Flask(__name__)


@app.route('/')
def index():
    return render_template('index.html')


@app.route('/contact', methods=['POST'])
def contact():
    # Handle contact form submission
    data = request.get_json()

    # Here you would typically process the form data
    # For now, we'll just return a success response
    return jsonify({
        'status': 'success',
        'message': 'Thank you for your message. We will get back to you soon!'
    })

@app.route('/download_images', methods=['GET'])
def download_images():
    # Specify the paths to the images
    image1_path = 'static/images/New advance brochure/brochure.jpg'
    image2_path = 'static/images/New advance brochure/brochure2.jpg'

    # Create a ZIP file in memory
    from io import BytesIO
    from zipfile import ZipFile

    zip_buffer = BytesIO()
    with ZipFile(zip_buffer, 'w') as zip_file:
        zip_file.write(image1_path, 'image1.png')
        zip_file.write(image2_path, 'image2.png')

    # Reset the buffer position to the beginning
    zip_buffer.seek(0)

    # Return the ZIP file for download
    return send_file(zip_buffer, as_attachment=True, download_name='images.zip')


@app.route('/danphe-english-school')
def danphe_english_school():
    return render_template('danphe-english-school.html')


@app.route('/republica-college')
def republica_college():
    return render_template('republica-college.html')


@app.route('/advance-academy')
def advance_academy():
    return render_template('advance-academy.html')


@app.route('/science_stream')
def science_stream():
    return render_template('science.html')


@app.route('/management_stream')
def management_stream():
    return render_template('management.html')


@app.route('/humanities_stream')
def humanities_stream():
    return render_template('humanities.html')


@app.route('/blog_page')
def blog_page():
    return render_template('blog.html')


@app.route('/apply_now')
def apply_now():
    return render_template('apply.html')

@app.route('/about')
def about():
    return render_template('about.html')


if __name__ == '__main__':
    app.run(debug=True)

#
