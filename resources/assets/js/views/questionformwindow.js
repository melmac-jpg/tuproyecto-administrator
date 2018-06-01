/**
* Class QuestionFormWindow extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.QuestionFormWindow = Backbone.View.extend({
        el: '#modal-form',
        template: _.template( ($('#form-options-question-tpl').html() || '') ),
        templateField: _.template( ($('#type-question-field-tpl').html() || '') ),
        templateOptionsQuestion: _.template( ($('#type-options-question-tpl').html() || '') ),
        templateOptionsQuestionFather: _.template( ($('#options-question-father-tpl').html() || '') ),
        events: {
            'submit #form-modal-all': 'onSubmit',
            'click .cancel-action': 'onModalDestroy',
            'click .q-elements-content': 'onRenderTypeQuestion',
            'click .add-option': 'onAddOption',
            'change #codigo_categoria_foro': 'onChangeFatherQuestion'
		},
        parameters: {
            view: {},
            data: {},
            template: '',
            dataFilter: {}
        },

        /**
        * Constructor Method
        */
        initialize : function(opts) {
            _.bindAll(this, 'render');

            // extends attributtes
            if( opts !== undefined && _.isObject(opts.parameters) ){
                this.parameters = _.extend({}, this.parameters, opts.parameters );
            }

            //Instance new collection
            this.optionList = new app.OptionsQuestionList();

            // Init attributes
            this.$formModal = this.$('#form-modal-all');

            // Init Attributes
            this.configAlert = {
                'wrapper': '#main-wrap',
                'closeTime': 6000,
                'speedOpen': 500,
                'speedClose': 500
            };

            this.listenTo( this.optionList, "add", this.onOneOption );
            this.listenTo( this.optionList, "reset", this.onAllOptions );
            this.listenTo( this.optionList, 'request', this.loadSpinner );
			this.listenTo( this.optionList, 'sync', this.responseServer);
        },

        /*
        * Render View Element
        */
        render: function() {

            var attributes = this.model.toJSON();
            _.extend(attributes, this.parameters.data);

            if(this.model.id){
                console.log('model: ', this.model);
                // attributes.pregunta_padre = this.parameters.data['squestion'];
            }

            // Change modal text and content
            this.$el.find('.modal-title').html('Agregar pregunta');
            this.$el.find('.content-modal').html( this.template(attributes) );

            this.$el.modal("show").removeAttr('tabindex');
            this.ready();

            // render editor
            ReactDOM.render(React.createElement(SimpleEditor, {
                content: this.model,
                formCreate: this.$formModal,
                nameField: "texto_pregunta_encuesta",
                value: this.model.get('texto_pregunta_encuesta'),
                minHeight: 50,
                column: "col-md-12 col-sm-12 col-xs-12",
                previewHide: true,
                required: true
            }, null), document.getElementById('name-question'));

            ReactDOM.render(React.createElement(SimpleEditor, {
                content: this.model,
                formCreate: this.$formModal,
                nameField: "texto_opcional_pregunta",
                value: this.model.get('texto_opcional_pregunta'),
                minHeight: 50,
                column: "col-md-12 col-sm-12 col-xs-12",
                previewHide: true
            }, null), document.getElementById('name-question-help'));

            if(this.parameters.data['squestion'] || this.model.get('pregunta_padre') ){
                this.$el.find('input[name=numero_pregunta_encuesta]').removeAttr('required');
            }

            if( !_.isUndefined(this.model.id) ){
                this.$el.find('input[name=texto_pregunta_encuesta]').val( this.model.get('texto_pregunta_encuesta') );
                this.$el.find('input[name=texto_opcional_pregunta]').val( this.model.get('texto_opcional_pregunta') );

                this.onTypeQuestion({tipo_pregunta_encuesta: this.model.get('tipo_pregunta_encuesta'), tipo_campo_pregunta: this.model.get('tipo_campo_pregunta'), longitud: this.model.get('longitud_pregunta_encuesta')});

                if( !_.isUndefined( this.model.get('pregunta_padre') ) && !_.isNull( this.model.get('pregunta_padre') ) ){
                    this.optionsItBelongs(this.model.get('pregunta_padre'));
                }
            }

            this.renderElement();

            if(!_.isUndefined(this.parameters.data['opciones']) && this.parameters.data['opciones'].length){
                this.optionList.reset( this.parameters.data['opciones'] );
            }
            return this;
        },

        /**
        * fires libraries js
        */
        ready: function () {
            // reload plugins
            if(typeof window.initComponent.select2Trigger == 'function' ){
                window.initComponent.select2Trigger();
            }

            if( typeof(window.initComponent.datepickerTrigger) == 'function'){
                window.initComponent.datepickerTrigger();
            }

            if( typeof window.initComponent.icheckTrigger == 'function' ){
                window.initComponent.icheckTrigger();
            }
        },

        // Render Element
        renderElement: function () {
            this.$wrapperOption = this.$('#field-option');
        },

        // Check options it belongs
        optionsItBelongs: function (data) {
            var dataOptions = [];
            // var dataOptions = _.find(this.parameters.data['questions'], function(model){
            //     return model.codigo_pregunta_encuesta == data;
            // });

            if(this.model.get('codigo_pregunta_encuesta')){
                var optionsItBelongs = _.pluck( _.filter(this.parameters.data['questions'], function(model){
                    return model.codigo_pregunta_encuesta == this.model.get('codigo_pregunta_encuesta');
                }.bind(this) ), 'codigo_opcion_encuesta');

                _.each(dataOptions.opciones, function (options) {
                    options.checked = false;
                    if( _.contains(optionsItBelongs, options.codigo_opcion_encuesta) ){
                        options.checked = true;
                    }

                    return options;
                });
            }

            this.onOptionsQuestionFather(dataOptions);
        },

        // Change option father question
        onChangeFatherQuestion: function (e) {
            e.preventDefault();
            var fatherQuestion = $(e.currentTarget).val();

            this.optionsItBelongs(fatherQuestion);
        },

        // Render options question father
        onOptionsQuestionFather: function (data) {
            var optionsQuestionFather = this.$('#options-question-father');

            optionsQuestionFather.html( this.templateOptionsQuestionFather( {data: data} ) );

            this.ready();
        },

        // render type question
        onRenderTypeQuestion: function (e) {
            var data = $(e.target).val() ? $(e.target).val().split("_") : '',
                dataNew = [];

            dataNew.tipo_pregunta_encuesta = data[0];
            dataNew.tipo_campo_pregunta = data[1];

            this.onTypeQuestion(dataNew);
        },

        // Type question
        onTypeQuestion: function (data) {
            var typeQuestion = this.$('.type-question-field');

            if(data.tipo_campo_pregunta){
                if( data.tipo_campo_pregunta == window._tp.typeQuestionField['singleText']){
                    typeQuestion.html( this.templateField( { id: data.tipo_campo_pregunta, longitud_pregunta_encuesta: data.longitud } ) )
                }

                if( data.tipo_campo_pregunta == window._tp.typeQuestionField['longText']){
                    typeQuestion.html( this.templateField( { id: data.tipo_campo_pregunta, longitud_pregunta_encuesta: data.longitud } ) )
                }

                if( data.tipo_campo_pregunta == window._tp.typeQuestionField['select'] ){
                    typeQuestion.html( this.templateOptionsQuestion( { id: data.tipo_campo_pregunta} ) )
                }
            }

            if(!data.tipo_campo_pregunta && data.tipo_pregunta_encuesta){
                if( data.tipo_pregunta_encuesta == window._tp.typeQuestionSurvey['single'] || data.tipo_pregunta_encuesta == window._tp.typeQuestionSurvey['multiple'] ){
                    typeQuestion.html( this.templateOptionsQuestion( { id: data.tipo_pregunta_encuesta} ) )
                }
            }

            if(typeQuestion.find('#tipo_pregunta_encuesta').length){
                $('#tipo_pregunta_encuesta').remove();
            }
        },

        // Travel data for create view of options
        onOneOption: function (option) {
            var view = new app.OptionsQuestionsListView({
                model: option
            });
            this.$wrapperOption.append( view.render().el );
        },

        // Add one to one options
        onAddOption: function () {
            var listOption = 0,
                data = window.Misc.formToJson(this.$formModal),
                last = _.last(this.optionList.pluck('codigo_opcion_encuesta'));
                _.extend(data, this.parameters.data);

            if(!_.isUndefined(last)){
                listOption = last;
            }

            data.codigo_opcion_encuesta = parseInt(listOption) + 1;
            if(!_.isEmpty(data.texto_opcion_encuesta) && !_.isEmpty(data.orden_opcion_encuesta)){
                if(this.model.id){
                    data.codigo_pregunta_encuesta = this.model.get('codigo_pregunta_encuesta');

                    // New model data
                    this.optionList.create(data, {wait:true, success: function(model, resp, opts){
                        var type = resp.success ? 'success' : 'alert',
                        text = resp.success ?
                        (resp.message !== undefined ? resp.message : '')
                        : resp.errors;

                        if( _.isObject( resp.errors ) ) {
                            var listError = '<ul>';

                            $.each(resp.errors, function(field, item) {
                                listError += '<li>'+ item[0] +'</li>';
                            });
                            listError += '</ul>';

                            text = listError;
                        }

                        var config = {
                            'text': text,
                            'type': type
                        };
                        _.extend( this.configAlert, config );

                        window.Misc.showAlertBox( this.configAlert );
                    }.bind(this)});
                }else {
                    this.renderElement();
                    this.optionList.add(data);
                }

                // Clear inputs
                this.resetFields( this.$formModal.find('[name="fields_option_question"]') );
            }else{
                var config = {
                    'text': 'Debe tener texto opción y un orden',
                    'type': 'alert'
                };
                _.extend( this.configAlert, config );

                window.Misc.showAlertBox( this.configAlert );
            }

        },

        // Get all options
        onAllOptions: function () {
            this.$wrapperOption.html('');
            this.optionList.forEach( this.onOneOption, this );
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function () {
            window.Misc.setSpinner( this.wrapperOption );
        },

        /**
        * response of the server
        */
        responseServer: function ( model, resp, opts ) {

            //complete proccess
            window.Misc.removeSpinner({
                'wrap': this.wrapperOption,
                'direct': false
            });
        },

        /**
		* reset form fields
		* @param parentForm Element
		*/
		resetFields: function (parentForm) {
			// reset inputs
            $(':input', parentForm).not(':button, :submit, :reset, :hidden, :checkbox, :radio').val('');

			this.ready();
		},

        /*
        * Submit data
        */
        onSubmit: function (e) {
            e.preventDefault();

            var _this = this,
                data = window.Misc.formToJson( this.$formModal );

            if(this.optionList.length){
                data.options = this.optionList.toJSON();
            }

            _.extend(data, _.omit(this.parameters.data, 'questions'));

            if(this.model.id){
                this.model.save(data, {wait: true, patch: true,
                    success: function (model, resp) {
                        // complete proccess
                        window.Misc.removeSpinner({
                            'wrap': _this.$el,
                            'direct': false
                        });

                        _this.$el.modal().off();
                        _this.$el.modal('hide');

                        // response success or error
                        var type = resp.success ? 'success' : 'alert',
                            text = resp.success ?
                                (resp.message !== undefined ? resp.message : '...')
                                : resp.errors;

                        if( _.isObject( resp.errors ) ){

                            var listError = '<ul>';

                            $.each(resp.errors, function(field, item) {
                                listError += '<li>'+ item[0] +'</li>';
                            });
                            listError += '</ul>';

                            text = listError;
                        }

                        var config = {
                            'text': text,
                            'type': type
                        }
                        confCrop =  _.extend({}, _this.configAlert, config);

                        //complete proccess
                        if( resp.success !== undefined ){
                            if( resp.success ){
                                _this.model.changed;
                                window.Misc.showAlertBox( confCrop );
                            }else{
                                window.Misc.showAlertBox( confCrop );

                            }
                        }
                    }
                });
            }else{
                this.collection.create(data, {wait: true,
                    success: function (model, resp) {
                        // complete proccess
                        window.Misc.removeSpinner({
                            'wrap': _this.$el,
                            'direct': false
                        });

                        _this.$el.modal().off();
                        _this.$el.modal('hide');

                        // response success or error
                        var type = resp.success ? 'success' : 'alert',
                            text = resp.success ?
                                (resp.message !== undefined ? resp.message : '...')
                                : resp.errors;

                        if( _.isObject( resp.errors ) ){

                            var listError = '<ul>';

                            $.each(resp.errors, function(field, item) {
                                listError += '<li>'+ item[0] +'</li>';
                            });
                            listError += '</ul>';

                            text = listError;
                        }

                        var config = {
                            'text': text,
                            'type': type
                        }
                        confCrop =  _.extend({}, _this.configAlert, config);

                        //complete proccess
                        if( resp.success !== undefined ){
                            if( resp.success ){
                                window.Misc.showAlertBox( confCrop );
                            }else{
                                window.Misc.showAlertBox( confCrop );

                            }
                        }
                    }
                });
            }
        },

        // Destroy modal
        onModalDestroy: function (e){
            this.$el.modal().off();
        }
   });

})(jQuery, this, this.document);
