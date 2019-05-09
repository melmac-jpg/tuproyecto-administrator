/**
* Class FormGroupItemView extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.FormGroupItemView = Backbone.View.extend({
        tagName: 'section',
        template: _.template( ( $('#container-group-tpl').html()  || '' ) ),
        templateActions: _.template( ( $('#actions-sub-question-tpl').html()  || '' ) ),
        events: {
            'mouseenter .actions-question-container': 'onRenderButtons',
            'mouseleave .actions-question-container': 'onRemoveButtons',
            // 'click .add-group': 'onAddGroup',
            // 'click .add-question': 'onModalQuestion',
            'click .edit-group': 'onModalEditGroup',
            'click .remove-group': 'onRemoveGroup'
        },
        parameters: {
            data: {},
            render: false,
			dataFilter: {},
        },

        /**
        * Constructor Method
        */
        initialize: function (opts) {
            // extend parameters
			if(!_.isUndefined(opts) && _.isObject(opts.parameters)){
                this.parameters = $.extend({}, this.parameters, opts.parameters);
            }

            // Intance new model
            this.formQuestionModel = new app.FormQuestionModel();

            // Instance new collection
            this.formQuestionsList = new app.FormQuestionsList();

            // Init Attributes
            this.configAlert = {
                'wrapper': '#main-wrap',
                'closeTime': 6000,
                'speedOpen': 500,
                'speedClose': 500
            };

			// Events Listener
			this.listenTo( this.model, 'change', this.render );
        },

        render: function () {
            var attributes = this.model.toJSON();
            attributes.editable = this.parameters.editable;

			this.$el.html( this.template(attributes) );

            // reference to elements
            this.$wrapperQuestions = this.$('.container-questions');

            // render reference views
            this.referenceViews();

			return this;
        },

        // Function obtain data Parameters useful for send to others views
        //     getDataParameters: function() {
        //         data = {
        //             model: this.model,
        //             parameters: _.extend({}, this.parameters)
        //         };
        //         return data;
        //     },

        // reference to views
        referenceViews: function () {
            // console.log('Parameters', this.parameters);
            var view = new app.FormQuestionsListView({
                el: this.$wrapperQuestions,
                model: this.model,
                collection: this.formQuestionsList,
                parameters:  _.extend({}, this.parameters, {
                    codigo_grupo_pregunta_encuesta: this.model.get('codigo_grupo_pregunta_encuesta'),
                    page: this.model.get('pagina_grupo_pregunta')
                })
            });
            view.render();
            view.ready();

            this.formQuestionsList.reset(this.parameters.questionsFilter);
        },


        /**
        * fires libraries js
        */
        ready: function () {
            // reload plugins
            if( typeof window.initComponent.icheckTrigger == 'function' ){
                window.initComponent.icheckTrigger();
            }
        },

        // Render buttons question
        onRenderButtons: function (e) {
            e.preventDefault();

            if(this.parameters.editable){
                var base = $(e.target),
                    attributes = this.model.toJSON();

                base.html( this.templateActions(attributes) );
                this.$('.buttons-for-sub-question').show();
            }
        },

        // Remove buttons question
        onRemoveButtons: function (e) {
            e.preventDefault();
            this.$('.buttons-for-sub-question').hide();
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function () {
            window.Misc.setSpinner( this.$el );
        },

        /**
        * response of the server
        */
        responseServer: function ( model, resp, opts ) {

            //complete proccess
            window.Misc.removeSpinner({
                'wrap': this.$el,
                'direct': false
            });
        },

        // View modal
        onViewModalGroup: function (model) {
            if (!this.parameters.data['codigo_version_encuesta']) {
                this.parameters.data['codigo_version_encuesta'] = $('#codigo_version_encuesta').find('option:selected').val();
            }

            this.modalFormGroup = new app.FormWindow({
                model: model,
                collection: this.collection,
                parameters: {
                    data: _.extend( this.parameters.data, {
                        pagina_grupo_pregunta: this.model.get('pagina_grupo_pregunta')
                    }),
                    title: 'Grupo'
                }
            });

            this.modalFormGroup.render();
        },

        // onAddGroup: function (e) {
        //     e.preventDefault();
        //     e.stopPropagation();
        //
        //     this.parameters.view.trigger('create', this.formQuestionModel, this.collection, {pagina_grupo_pregunta: this.model.get('pagina_grupo_pregunta')});
        // },

        // Open modal view
        // onAddGroup: function (e) {
        //     e.preventDefault();
        //     e.stopPropagation();
        //     // Init model
        //     this.formQuestionGroupModel = new app.FormQuestionGroupModel();
        //     this.onViewModalGroup(this.formQuestionGroupModel);
        // },

        // Render modal for edit group
        onModalEditGroup: function (e) {
            e.preventDefault();
            e.stopPropagation();

            this.onViewModalGroup(this.model);
        },

        // Render modal for question
        // onModalQuestion: function (e) {
        //     e.preventDefault();
        //     e.stopPropagation();
        //
        //     if (!this.parameters.data['codigo_version_encuesta']) {
        //         this.parameters.data['codigo_version_encuesta'] = $('#codigo_version_encuesta').find('option:selected').val();
        //     }
        //
        //     this.modalQuestionForm = new app.QuestionFormWindow({
        //         model: this.formQuestionModel,
        //         collection: this.formQuestionsList,
        //         parameters: {
        //             template: _.template( ($('#form-options-question-tpl').html() || '') ),
        //             data: _.extend({}, _.omit(this.parameters.questions, 'questions'), {codigo_grupo_pregunta_encuesta: this.model.get('codigo_grupo_pregunta_encuesta'), codigo_encuesta: this.model.get('codigo_encuesta')})
        //         }
        //     });
        //
        //     this.modalQuestionForm.render();
        // },

        // remove group
        onRemoveGroup: function (e) {
            e.preventDefault();

            var _this = this,
                questions = this.formQuestionsList.filter({codigo_grupo_pregunta_encuesta: this.model.get('codigo_grupo_pregunta_encuesta')});

            if( questions.length == 0 ){

                this.model.destroy({success: function (model, resp){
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

                            _this.$el.next().remove();
                            _this.$el.remove();
                            // _this.collection.set();
                        }else{
                            window.Misc.showAlertBox( confCrop );
                        }
                    }
                }});
            }else{
                var config = {
                    'text': 'No se puede eliminar el grupo porque contiene una o más preguntas',
                    'type': 'alert'
                }
                confCrop =  _.extend({}, this.configAlert, config);

                window.Misc.showAlertBox( confCrop );
            }
        }
    });

})(jQuery, this, this.document);
