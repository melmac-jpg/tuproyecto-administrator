import React, { Component } from 'react'
import toMarkdown from 'to-markdown'
import { Editor, ButtonBar, ButtonGroup, Field, Preview, EmojiBar } from 'pulse-editor'
import jQuery from 'jquery/dist/jquery'
import Misc from '../helpers/misc.js'
// import Expand from './expand'
import {
  Base,
  Bold,
  Italic,
  Underline,
  Code,
  Link,
  Image,
  OrderedList,
  UnorderedList,
  Quote,
  Heading,
  Youtube,
} from 'pulse-editor/buttons'

class ProjectEditor extends Component {
    constructor(props) {
        super(props);

        // initialize attributes
        let data = Misc.formToJson( props.formCreate );

        // events handler
        this.setRef = this.setRef.bind(this);
        props.content.on('change:texto_contenido', this.writeValue, this );

        this.state = {
            value: data.texto_contenido
        }
    }

    componentDidMount() {
        this.props.content.set('texto_contenido', this.state.value);
    }

    componentWillUnmount() {
        this.props.content.off('change', null, this );
    }

    writeValue(content, value) {
        this.editor.writeValue({ target: { value: toMarkdown(value, {
            converters: [
                { //block elements
                    filter: ['div'],
                    replacement: function (innerHTML, node) {
                        return innerHTML + '\n';
                    }
                },
                { //line elements
                    filter: ['span'],
                    replacement: function (innerHTML, node) {
                        return innerHTML;
                    }
                },
                {
                    filter: function (node) {
                        return node.nodeName === 'IFRAME' && node.getAttribute('src').search(/youtube|youtu\.be/gi) !== -1;
                    },
                    replacement: function (innerHTML, node) {
                        var mdVideo = '';
                        if( node.getAttribute('src').search(/youtube|youtu\.be/gi) !== -1 ) {
                            mdVideo = '@[youtube]('+ Misc.convertVideoEmbed( node.getAttribute('src'), node.getAttribute('src').match(/youtube|youtu\.be/gi)[0] ) +')';
                        }
                        console.log( mdVideo );
                        return mdVideo +'\n'+ innerHTML;
                    }
                }
            ]
        }) } });
    }

    handleChange({ selected, selection, markdown, html, native }) {
        //
    }

    handleDrop(event) {
        //
    }

    handleSubmit(event) {
        //
    }

    setRef(editor) {
        this.editor = editor;
    }

    render() {
        return (
            <main>
                <Editor
                name="main-editor"
                defaultValue={this.state.value}
                onChange={this.handleChange}
                onDrop={this.handleDrop}
                editorRef={this.setRef}
                >
                    <ButtonBar>
                        <ButtonGroup>
                            <Bold><i className='fa fa-bold' aria-hidden='true' /></Bold>
                            <Italic><i className='fa fa-italic' aria-hidden='true' /></Italic>
                            <Underline><i className='fa fa-underline' aria-hidden='true' /></Underline>
                        </ButtonGroup>
                        <ButtonGroup>
                            <Code><span><i className='fa fa-code' aria-hidden='true' /> Insert code</span></Code>
                            <Link><span><i className='fa fa-link' aria-hidden='true' /> Link</span></Link>
                            <Image><span><i className='fa fa-image' aria-hidden='true' /> Image</span></Image>
                        </ButtonGroup>
                        <ButtonGroup>
                            <OrderedList><i className='fa fa-list-ol' aria-hidden='true' /></OrderedList>
                            <UnorderedList><i className='fa fa-list-ul' aria-hidden='true' /></UnorderedList>
                            <Quote><i className='fa fa-quote-left' aria-hidden='true' /></Quote>
                            <Heading><i className='fa fa-header' aria-hidden='true' /></Heading>
                            <Youtube><i className='fa fa-youtube-play' aria-hidden='true' /></Youtube>
                        </ButtonGroup>

                    </ButtonBar>
                    <div className='PulseEditor-content'>
                        <Field required name={this.props.nameField} style={{ height: '30px' }} />
                        <Preview />
                    </div>
                    <EmojiBar />
                </Editor>
            </main>
        )
    }
}

export default ProjectEditor
