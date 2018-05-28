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
            'mouseenter .question-block-left': 'onRenderButtons',
            'mouseleave .question-block-left': 'onRemoveButtons',
            'click .add-question': 'onModalQuestion',
            'click .edit-question': 'onModalQuestionEdit'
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
            // console.log('entra al render');
            var attributes = this.model.toJSON();
            attributes.review = this.parameters.review;

            this.$el.html( this[this.parameters['renderTemplate']](attributes) );

            return this;
        },

        // Render buttons question
        onRenderButtons: function (e) {
            e.preventDefault();
            var base = $(e.target).find('.actions-question');
            base.html( this.templateActions() );
            this.$('.buttons-for-sub-question').show();
        },

        // Remove buttons question
        onRemoveButtons: function (e) {
            e.preventDefault();
            this.$('.buttons-for-sub-question').hide();
        },

        onViewModal: function (model) {

            this.optionList = new app.OptionsQuestionList();

            this.modalQuestionForm = new app.QuestionFormWindow({
                model: model,
                collection: this.collection,
                parameters: {
                    data: _.extend({}, _.omit(this.parameters.data, 'questions'), {options: this.optionList})
                }
            });
            this.modalQuestionForm.render();

            if(this.model.id){
                this.optionList.fetch( {data: {pregunta: this.model.get('codigo_pregunta_encuesta')}, reset: true} );
            }
        },

        onModalQuestion: function (e) {
            e.preventDefault();
            e.stopPropagation();

            this.questionFormModel = new app.FormQuestionModel();

            this.onViewModal(this.questionFormModel);
        },

        // Render modal for question
        onModalQuestionEdit: function (e) {
            e.preventDefault();
            e.stopPropagation();

            this.onViewModal(this.model);
        }
    });

})(jQuery, this, this.document);
