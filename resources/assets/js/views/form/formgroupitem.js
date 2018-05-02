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
        template: _.template( ( $('#add-item-group-tpl').html()  || '' ) ),
        templateActions: _.template( ( $('#actions-question-tpl').html()  || '' ) ),
        events: {
            'mouseenter .actions-question-container': 'onRenderButtons',
            'mouseleave .actions-question-container': 'onRemoveButtons',
            'click .add-question': 'onModalQuestion'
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

            // Instance new collection
            this.formQuestionsList = new app.FormQuestionsList();

			// Events Listener
			this.listenTo( this.model, 'change', this.render );
        },

        render: function () {
            var attributes = this.model.toJSON();
			this.$el.html( this.template(attributes) );

            // reference to elements
            this.$wrapperQuestions = this.$('.container-question');

            // render reference views
            this.referenceViews();

			return this;
        },

        // reference to views
        referenceViews: function (question) {
            var view = new app.FormQuestionsListView({
                el: this.$wrapperQuestions,
                model: this.model,
                collection: this.formQuestionsList,
                parameters: {
                    data: _.extend({}, this.parameters.data, {codigo_grupo_pregunta_encuesta: this.model.get('codigo_grupo_pregunta_encuesta')})
                }
            });
            view.render();

            this.formQuestionsList.reset(this.parameters.data['questions']);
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
                collection: this.formQuestionsList,
                parameters: {
                    template: _.template( ($('#form-options-question-tpl').html() || '') ),
                    data: _.extend({}, _.omit(this.parameters.data, 'questions'), {codigo_grupo_pregunta_encuesta: this.model.get('codigo_grupo_pregunta_encuesta')})
                }
            });

            this.modalQuestionForm.render();
        }
    });

})(jQuery, this, this.document);
