/**
* Class FormQuestionsListView extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.FormQuestionsListView = Backbone.View.extend({
        tagName: 'section',
        // templateResultCount: _.template( ($('#browse-result-count-tpl').html() || '') ),
        // events: {
        //     'click .add-question': 'onModalQuestion'
        // },
        parameters: {
            data:{},
			dataFilter: {}
        },

        /**
        * Constructor Method
        */
        initialize: function (opts) {
            // extends parameters
            if( opts !== undefined && _.isObject(opts.parameters) ){
                this.parameters = _.extend({}, this.parameters, opts.parameters);
            }

            // Events Listeners
			this.listenTo( this.collection, 'change', this.render );
			this.listenTo( this.collection, 'add', this.addQuestion );
			this.listenTo( this.collection, 'reset', this.addQuestions );
			this.listenTo( this.collection, 'request', this.loadSpinner);
			this.listenTo( this.collection, 'sync', this.responseServer);
        },

        render: function () {
            //
        },

        /**
		* fires libraries js and functions
		*/
        ready: function () {
            if( typeof window.initComponent.configEllipsis == 'function' ){
                window.initComponent.configEllipsis();
            }

            if( typeof window.initComponent.icheckTrigger == 'function' ){
                window.initComponent.icheckTrigger();
            }
        },

        addQuestion: function (question) {
            var renderQuestion = '';

            switch( question.get('tipo_pregunta_encuesta') ) {
                case window._tp.typeQuestionSurvey['open']: renderQuestion = 'templateOpenQuestion'; break;
                case window._tp.typeQuestionSurvey['single']: renderQuestion = 'templateSingleQuestion'; break;
                case window._tp.typeQuestionSurvey['multiple']: renderQuestion = 'templateMultipleQuestion'; break;
                case window._tp.typeQuestionSurvey['upload']: renderQuestion = 'templateUploadQuestion'; break;
                case window._tp.typeQuestionSurvey['matriz']: renderQuestion = 'templateMatrizQuestion'; break;
                default: renderQuestion = 'templateOpenQuestion'; break;
            }

            if(question.get('codigo_grupo_pregunta_encuesta') == this.model.get('codigo_grupo_pregunta_encuesta')){
                var view = new app.FormQuestionsItemView({
                    model: question,
                    className: 'tile-stats',
                    parameters: {
                        data: _.extend({}, this.parameters.data),
                        renderTemplate: renderQuestion,
                    }
                });
                this.$el.append( view.render().el );
            }
            this.ready();
        },

        addQuestions: function () {
            this.$el.html('');
            this.collection.forEach( this.addQuestion, this );
        },

        /**
		* Load spinner on the request
		*/
		loadSpinner: function ( target, xhr, opts ) {
			window.Misc.setSpinner( this.$el );
		},

        /**
		* response of the server
		*/
		responseServer: function ( target, resp, opts ) {
			window.Misc.removeSpinner({
				'wrap': this.$el,
				'direct': false
			});
		},

        // Render modal for question
        onModalQuestion: function (e) {
            e.preventDefault();
            e.stopPropagation();

            this.questionFormModel = new app.FormQuestionModel();

            this.listenToOnce( this.questionFormModel, 'change:codigo_pregunta_encuesta', function (model) {
                this.collection.add(model);
            });

            this.modalQuestionForm = new app.QuestionFormWindow({
                model: this.questionFormModel,
                parameters: {
                    template: _.template( ($('#form-options-question-tpl').html() || '') ),
                    data: _.extend({}, _.omit(this.parameters.data, 'questions'))
                }
            });
            this.modalQuestionForm.render();
        }
    });

})(jQuery, this, this.document);
