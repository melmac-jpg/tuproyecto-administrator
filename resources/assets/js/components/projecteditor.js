import React, { Component } from 'react';
import PropTypes from 'prop-types';
import FroalaEditor from 'react-froala-wysiwyg';
import FroalaEditorView from 'react-froala-wysiwyg/FroalaEditorView';
import Backbone from '../../libs/backbone/backbone';
import Misc from '../helpers/misc.js';

class ProjectEditor extends React.Component {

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
        this.handleModelChange = this.handleModelChange.bind(this);
        props.content.on(`change:${props.nameField}`, this.writeValue, this);
    }

    componentDidMount() {
        this.props.content.set(this.props.nameField, this.defaultValue);
    }

    componentWillUnmount() {
        this.props.content.off(`change`, this.writeValue, this);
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
    handleModelChange(model) {
        this.setState({value: model});
    }

    render() {
        let config = {
            placeholderText: '¡Edita tu contenido aquí!',
            language: 'es',
            toolbarButtons: ['bold', 'italic', 'underline', 'strikeThrough', 'subscript', 'superscript', '|', 'paragraphStyle', 'paragraphFormat', 'align', 'formatOL', 'formatUL', 'outdent', 'indent', 'quote', '-', 'insertLink', 'insertImage', 'insertVideo', 'insertTable', '|', 'emoticons', 'specialCharacters', 'insertHR', 'selectAll', 'clearFormatting', '|', 'spellChecker', 'help', 'html', '|', 'undo', 'redo', 'fullscreen'],
            charCounterCount: true,
            events: {
                'froalaEditor.initialized': (e, editor) => {
                    // e.target.setAttribute('name', this.props.nameField);
                    // console.log( 'editor instance::', e, editor );
                }
            }
        };

        return (
            <div className="row">
                <div className="col-md-6">
                    <FroalaEditor
                        tag="texarea"
                        config={config}
                        model={this.state.value}
                        onModelChange={this.handleModelChange}
                    />
                </div>
                <div className="col-md-6">
                    <FroalaEditorView
                        model={this.state.value}
                    />
                </div>
            </div>
        );
    }
}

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

export default ProjectEditor
