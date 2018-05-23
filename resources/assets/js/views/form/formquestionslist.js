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
        templateActions: _.template( ( $('#actions-question-tpl').html()  || '' ) ),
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

            // Instance new collection
            this.formQuestionsList = new app.FormQuestionsList();

            // reference to elements
            this.$wrapperQuestion = this.$('.container-questions');

            // Events Listeners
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
            if(question instanceof Backbone.Model){
                tipo_pregunta_encuesta = question.get('tipo_pregunta_encuesta');
                id = 'question-'+question.get('numero_pregunta_encuesta');
                numero_pregunta = question.get('numero_pregunta_encuesta');
                codigo_pregunta = question.get('codigo_pregunta_encuesta');
                opciones = question.get('opciones');
            }else{
                tipo_pregunta_encuesta = question['tipo_pregunta_encuesta'];
                id = 'subquestion-'+question['codigo_pregunta_encuesta'];
                codigo_pregunta = question['codigo_pregunta_encuesta'];
                opciones = question['opciones'];
            }

            var view = new app.FormQuestionsItemView({
                model: question,
                tagName: 'section',
                id: id,
                className: 'tile-stats',
                collection: this.collection,
                parameters: {
                    data: _.extend({}, this.parameters.data, {opciones: opciones}),
                    tipo_pregunta_encuesta: tipo_pregunta_encuesta,
                }
            });
            this.$el.append( view.render().el );

            if( this.$el.parents('#group-'+this.parameters.data['codigo_grupo_pregunta_encuesta']).length == 0 ){
                this.$('#question-'+numero_pregunta).after('<div class="add-page-question-container text-center">'+ this.templateActions() +'</div>');
            }

            var subquestions = _.unique( _.filter(this.parameters.data['questions'], function(model){
                return model.pregunta_padre == codigo_pregunta;
            }.bind(this)), 'codigo_pregunta_encuesta' );
console.log('subquestions: ', subquestions);
            subquestions.forEach( this.addQuestion, this );

            view.ready();
        },

        addQuestions: function () {
            var collection = this.collection.filter(function(model){ return model.get('pregunta_padre') == null });

            this.$el.html('');
            collection.forEach( this.addQuestion, this );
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
		}
    });

})(jQuery, this, this.document);
