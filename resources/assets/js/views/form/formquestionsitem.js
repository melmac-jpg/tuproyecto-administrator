/**
* Class FormQuestionsItemView extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.FormQuestionsItemView = Backbone.View.extend({
        templateOpenQuestion: _.template( ($('#form-open-question-tpl').html() || '') ),
        templateSingleQuestion: _.template( ($('#form-single-answer-tpl').html() || '') ),
        templateMultipleQuestion: _.template( ($('#form-multiple-answer-tpl').html() || '') ),
        templateUploadQuestion: _.template( ($('#form-upload-question-tpl').html() || '') ),
        templateMatrizQuestion: _.template( ($('#form-matriz-question-tpl').html() || '') ),
        templateActions: _.template( ( $('#actions-sub-question-tpl').html()  || '' ) ),
        events: {
            'mouseenter .actions-question': 'onRenderButtons',
            'mouseleave .actions-question': 'onRemoveButtons',
            'click .edit-question': 'onModalQuestion'
        },
        parameters: {
            data: {},
            review: false,
            renderTemplate: 'templateOpenQuestion'
        },

        /**
        * Constructor Method
        */
        initialize: function (opts) {
            // extends parameters
            if( opts !== undefined && _.isObject(opts.parameters) ) {
                this.parameters = _.extend({}, this.parameters, opts.parameters);
            }

            // Events Listener
			this.listenTo( this.model, "change", this.render );
        },

        /*
        * Render View Element
        */
        render: function () {
            var attributes = this.model.toJSON();
            attributes.review = this.parameters.review;

            this.$el.html( this[this.parameters['renderTemplate']](attributes) );

            return this;
        },

        // Render buttons question
        onRenderButtons: function (e) {
            e.preventDefault();
            var base = $(e.target);
            base.html( this.templateActions() );
            this.$('.buttons-for-sub-question').show();
        },

        // Remove buttons question
        onRemoveButtons: function (e) {
            e.preventDefault();
            this.$('.buttons-for-sub-question').hide();
        },

        // Render modal for question
        onModalQuestion: function (e) {
            e.preventDefault();
            e.stopPropagation();

            this.optionList = new app.OptionsQuestionList();
console.log('entra');
            this.modalQuestionForm = new app.QuestionFormWindow({
                model: this.model,
                collection: this.optionList,
                parameters: {
                    template: _.template( ($('#form-options-question-tpl').html() || '') ),
                    data: {
                        codigo_encuesta: this.parameters.data['codigo_encuesta'],
                        codigo_version_encuesta: this.parameters.data['version'],
                        codigo_grupo_pregunta_encuesta: this.model.get('codigo_grupo_pregunta_encuesta')
                    }
                }
            });
            this.modalQuestionForm.render();

            if(this.model.id){
                this.optionList.fetch( {data: {pregunta: this.model.get('codigo_pregunta_encuesta')}, reset: true} );
            }
        }
    });

})(jQuery, this, this.document);
