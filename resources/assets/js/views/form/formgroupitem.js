/**
* Class FormGroupItemView extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.FormGroupItemView = Backbone.View.extend({
        // tagName: 'section',
        templateGroup: _.template( ( $('#add-item-group-tpl').html()  || '' ) ),
        templateActions: _.template( ( $('#actions-question-tpl').html()  || '' ) ),
        events: {
            // 'mouseenter .actions-question-container': 'onRenderButtons',
            // 'mouseleave .actions-question-container': 'onRemoveButtons',
            // 'click .add-question': 'onModalQuestion'
        },
        parameters: {
            data: {},
			dataFilter: {}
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

			// Events Listener
			this.listenTo( this.model, 'change', this.render );
        },

        render: function () {
            var attributes = this.model.toJSON();
            console.log('attributes: ', attributes);
			this.$el.html( this.templateGroup(attributes) );
// console.log('entro');
            // render reference views
            // this.referenceViews();

			return this;
        },

        referenceViews: function () {
            var view = new app.FormQuestionsListEditView({
                model: this.model,
                // collection: this.collection,
                parameters: {
                    data: {
                        version: this.parameters.data['version']
                    }
                }
            });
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
            var base = $(e.target);
            base.html( this.templateActions() );
            this.$('.buttons-for-question').show();
        },

        // Remove buttons question
        onRemoveButtons: function (e) {
            e.preventDefault();
            this.$('.buttons-for-question').hide();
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

        // Render modal for question
        onModalQuestion: function (e) {
            e.preventDefault();
            e.stopPropagation();

            this.modalQuestionForm = new app.QuestionFormWindow({
                model: this.formQuestionModel,
                parameters: {
                    template: _.template( ($('#form-options-question-tpl').html() || '') ),
                    data: {
                        codigo_encuesta: this.model.get('codigo_encuesta'),
                        codigo_version_encuesta: this.parameters.data['version'],
                        codigo_grupo_pregunta_encuesta: this.model.get('codigo_grupo_pregunta_encuesta')
                    }
                }
            });

            this.modalQuestionForm.render();
        }
    });

})(jQuery, this, this.document);
