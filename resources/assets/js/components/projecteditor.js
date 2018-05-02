import React, { Component } from 'react';
import PropTypes from 'prop-types';

import ReactSummernote from 'react-summernote';
import "summernote/dist/summernote.js";
import "react-summernote/lang/summernote-es-ES.js";
import Backbone from '../../libs/backbone/backbone';
import Misc from '../helpers/misc.js';
import laroute from '../helpers/routes.js';

class ProjectEditor extends Component {

    constructor(props) {
        super(props);

        // initialize attributes
        let data = Misc.formToJson( props.formCreate );
        this.defaultValue = props.content.get(props.nameField) || data[props.nameField] || '';

        // set default states
        this.state = {
            value: ''
        };

        // events handler
        this.handleChange = this.handleChange.bind(this);
        this.imageUpload = this.imageUpload.bind(this);
        props.content.on(`change:${props.nameField}`, this.writeValue, this);
    }

    componentDidMount() {
        this.props.content.set(this.props.nameField, this.defaultValue);
    }

    componentWillUnmount() {
        this.props.content.off("change", this.writeValue, this);
    }

    /**
    * @param content
    * @param value
    * write value for state
    */
    writeValue(content, value) {
        this.setState({value: value});
    }

    /**
    * @param model
    * handler when editor model change
    */
    handleChange(content) {
        this.setState({value: content});
    }

    /*
    * reference editor
    */
    refEditor(editor) {
        this.editor = editor;
    }


    /**
    * @param files
    * images upload change
    */
    imageUpload(files, editor, welEditable) {
        var _this = this,
            dataFile = files[0],
            noteEditor = $('.note-editor');

        // load spinner
        Misc.setSpinner( noteEditor );

        let data = new FormData();
        data.append('file', dataFile);

        var customHeaders = new Headers({
            "X-Requested-With": "XMLHttpRequest",
            "X-CSRF-TOKEN": $('meta[name="csrf-token"]').attr('content'),
            "X-XSRF-TOKEN": window.Misc.getCsrf().getCookie('XSRF-TOKEN'),
        });

        fetch( Misc.urlFull(laroute.route('file.upload')), {
            method: "POST",
            credentials: "same-origin",
            headers: customHeaders,
            body: data
        }).then( function(response) {
            return response.json();
        }).then( function(data) {
            _this.editor.insertImage(data.file_path, welEditable);

            // remove spinner
            Misc.removeSpinner({
                wrap: noteEditor,
                direct: false
            });
        }).catch( function() {
            infoStatus: 'error'
        });
    }

    render() {
        let options = {
            lang: 'es-ES',
            minHeight: 250,
            dialogsInBody: true,
            placeholder: '¡Edita tu contenido aquí!',
            toolbar: [
                ['style', ['style']],
                ['font', ['bold', 'italic', 'underline', 'strikethrough', 'clear']],
                ['fontstyle', ['superscript', 'subscript']],
                ['color', ['color']],
                ['para', ['ul', 'ol', 'paragraph', 'hr', 'height']],
                ['table', ['table']],
                ['insert', ['link', 'picture', 'video']],
                ['view', ['fullscreen', 'codeview']],
                ['help', ['undo', 'redo', 'help']]
            ],
            tabsize: 2,
            prettifyHtml: true,
            codemirror: {
                indentWithTabs: true,
                lineNumbers: true,
                lineWrapping: true,
                mode: 'text/html',
                htmlMode: true,
                theme: 'mdn-like',
                tabMode: 'indent',
                tabSize: 2,
                extraKeys: {"Ctrl-Space": "autocomplete"}
            }
        };

        if(this.props.textHeight){
            options['height'] = this.props.textHeight;
        }

        return (
            <div className="row">
                <div className={ this.props.column ? this.props.column : "col-md-6" }>
                    <ReactSummernote
                        value={ this.props.value ? this.props.value : this.state.value }
                        options={options}
                        onChange={this.handleChange}
                        onImageUpload={this.imageUpload}
                        ref={(el) => { this.refEditor(el); }}
                    />
                    <input type="hidden" name={this.props.nameField} value={this.state.value} required={this.props.requiredField ? false : true} />
                </div>
                { this.props.previewHide ? '' :
                    <div className="col-md-6">
                        <div className="x_panel" dangerouslySetInnerHTML={{ __html: this.state.value }} />
                    </div>
                }
            </div>
        );
    }
}

class Input extends ReactSummernote {

    render() {

    }
};

ProjectEditor.propTypes = {
    formCreate: PropTypes.any.isRequired,
    content: PropTypes.object.isRequired,
    nameField: PropTypes.string.isRequired
};

ProjectEditor.defaultProps = {
    formCreate: '',
    content: {},
    nameField: ''
};

export default ProjectEditor;
