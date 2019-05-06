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
        templateQuestionBlockOptions: _.template( ( $('#question-block-options-tpl').html()  || '' ) ),
        events: {
            'mouseenter .question-block-left': 'onRenderButtons',
            'mouseleave .question-block-left': 'onRemoveButtons',
            // 'click .add-question': 'onModalQuestion',
            'click .add-subquestion': 'onModalQuestion',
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

            if(this.model instanceof Backbone.Model){
                this.model = this.model;
            }else {
                this.model = new app.FormQuestionModel(this.model);
            }

            // Events Listener
			this.listenTo( this.model, "change", this.render );
        },

        /*
        * Render View Element
        */
        render: function () {
            console.log('Element Questions Item', this.el);
            var attributes = this.model.toJSON(),
                renderQuestion = '',
                tipo_pregunta_encuesta = '';

            if(this.parameters.data['tipo_pregunta_encuesta']){
                tipo_pregunta_encuesta = this.parameters.data['tipo_pregunta_encuesta'];
            }else{
                tipo_pregunta_encuesta = attributes.tipo_pregunta_encuesta;
            }

            switch( parseInt(tipo_pregunta_encuesta) ) {
                case window._tp.typeQuestionSurvey['open']: renderQuestion = 'templateOpenQuestion'; break;
                case window._tp.typeQuestionSurvey['single']: renderQuestion = 'templateSingleQuestion'; break;
                case window._tp.typeQuestionSurvey['multiple']: renderQuestion = 'templateMultipleQuestion'; break;
                case window._tp.typeQuestionSurvey['upload']: renderQuestion = 'templateUploadQuestion'; break;
                case window._tp.typeQuestionSurvey['matriz']: renderQuestion = 'templateMatrizQuestion'; break;
                default: renderQuestion = 'templateOpenQuestion'; break;
            }

            attributes.review = this.parameters.review;
            this.$el.html( this[renderQuestion](attributes) );

            if(this.parameters.editable){
                this.$('#question-block-options').html( this.templateQuestionBlockOptions() );
            }

            // reference to elements
            this.$wrapperQuestion = this.$('.container-questions');
            this.ready();
            return this;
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
                var base = $(e.target).find('.actions-question');
                base.html( this.templateActions({codigo_grupo_pregunta_encuesta: this.model.get('codigo_grupo_pregunta_encuesta'), codigo_pregunta_encuesta: this.model.get('codigo_pregunta_encuesta')}) );
                this.$('.buttons-for-sub-question').show();
            }
        },

        // Remove buttons question
        onRemoveButtons: function (e) {
            e.preventDefault();
            this.$('.buttons-for-sub-question').hide();
        },

        // onViewModal: function (model, squestion) {
        //
        //     this.modalQuestionForm = new app.QuestionFormWindow({
        //         model: model,
        //         collection: this.collection,
        //         parameters: {
        //             data: _.extend({}, _.omit(this.parameters.data, 'questionsFilter'), {squestion: squestion})
        //         }
        //     });
        //     this.modalQuestionForm.render();
        // },

        // onModalQuestion: function (e) {
        //     e.preventDefault();
        //     e.stopPropagation();
        //
        //     var squestion = this.$(e.currentTarget).attr('data-squestion');
        //
        //     this.questionFormModel = new app.FormQuestionModel();
        //
        //     this.onViewModal(this.questionFormModel, squestion);
        // },

        // Render modal for question
        onModalQuestionEdit: function (e) {
            e.preventDefault();
            e.stopPropagation();

            this.parameters.view.trigger('edit', this.model);
            // this.onViewModal(this.model);
        }
    });

})(jQuery, this, this.document);
